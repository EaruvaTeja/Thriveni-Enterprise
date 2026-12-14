import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createContext, runInContext } from 'node:vm'
import { randomUUID } from 'node:crypto'

// Loads the lead script (apps-script/Code.gs, Email.gs, Setup.gs, Art.gs) into a Node sandbox with fake Google services,
// so Vitest can call the real functions. The sheet is an in-memory grid. The fakes follow the real services where
// it matters for the tests: formatDate throws on an invalid date, and a lock can be made busy.

export type FakeSheetState = {
  props: Record<string, string>
  lockFree: boolean
  quota: number
  mailFails: boolean
  failTo: string | null
  sent: Array<Record<string, unknown>>
  logs: string[]
}

export type ScriptHarness = {
  // the script's own functions (top-level in the .gs files)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the script's own functions, called by name
  [name: string]: any
  state: FakeSheetState
  grid: () => unknown[][]
  getLastRow: () => number
  setCell: (row: number, col: number, value: unknown) => void
  getCell: (row: number, col: number) => unknown
  // reads the body the script answered with
  post: (body: Record<string, unknown>) => { ok: boolean; code?: string; id?: string }
  postRaw: (raw: string) => { ok: boolean; code?: string; id?: string }
  date: (iso: string) => Date
}

const FILES = ['Code.gs', 'Email.gs', 'Setup.gs', 'Art.gs']
const DIR = join(process.cwd(), 'apps-script')

export function loadScript(overrides: Partial<FakeSheetState> = {}): ScriptHarness {
  const state: FakeSheetState = {
    props: {
      API_KEY: 'test-key-0123456789abcdef0123456789abcdef',
      SHEET_ID: 'sheet-test-id',
      SHEET_TAB: 'Leads',
      NOTIFY_TO: 'owner@example.test',
      ALERT_TO: 'dev@example.test',
    },
    lockFree: true,
    quota: 100,
    mailFails: false,
    failTo: null,
    sent: [],
    logs: [],
    ...overrides,
  }

  // in-memory sheet: grid[row-1][col-1]
  const grid: unknown[][] = []
  const cell = (r: number, c: number) => {
    while (grid.length < r) grid.push([])
    while (grid[r - 1].length < c) grid[r - 1].push('')
    return grid[r - 1][c - 1]
  }
  const setCell = (r: number, c: number, v: unknown) => {
    cell(r, c)
    grid[r - 1][c - 1] = v
  }
  const lastRow = () => {
    for (let r = grid.length; r >= 1; r--) {
      if (grid[r - 1].some((v) => v !== '' && v !== null && v !== undefined)) return r
    }
    return 0
  }

  const range = (row: number, col: number, rows = 1, cols = 1) => ({
    getValues: () => {
      const out: unknown[][] = []
      for (let r = 0; r < rows; r++) {
        const line: unknown[] = []
        for (let c = 0; c < cols; c++) line.push(cell(row + r, col + c))
        out.push(line)
      }
      return out
    },
    getValue: () => cell(row, col),
    setValue: (v: unknown) => setCell(row, col, v),
    setValues: (vals: unknown[][]) => {
      vals.forEach((line, r) => line.forEach((v, c) => setCell(row + r, col + c, v)))
    },
    setNumberFormat: () => undefined,
    setDataValidation: () => undefined,
  })

  const sheet = {
    getLastRow: () => lastRow(),
    getMaxRows: () => 1000,
    getRange: range,
    setFrozenRows: () => undefined,
    getName: () => state.props.SHEET_TAB,
  }
  const tabs: Record<string, typeof sheet> = {}

  const context: Record<string, unknown> = {
    console: {
      log: (m: string) => state.logs.push(String(m)),
      error: (m: string) => state.logs.push(String(m)),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (k: string) => (k in state.props ? state.props[k] : null),
      }),
    },
    LockService: {
      getScriptLock: () => ({
        tryLock: () => state.lockFree,
        releaseLock: () => undefined,
      }),
    },
    SpreadsheetApp: {
      openById: () => ({
        getSheetByName: (name: string) => tabs[name] ?? null,
        insertSheet: (name: string) => {
          tabs[name] = sheet
          return sheet
        },
      }),
      flush: () => undefined,
      newDataValidation: () => {
        const chain = {
          requireValueInList: () => chain,
          setAllowInvalid: () => chain,
          build: () => ({}),
        }
        return chain
      },
    },
    MailApp: {
      getRemainingDailyQuota: () => state.quota,
      sendEmail: (mail: Record<string, unknown>) => {
        // the failure applies to lead emails only, so the developer alert can still be checked
        if (state.mailFails && mail.to !== state.props.ALERT_TO) throw new Error('mail service down')
        if (state.failTo && mail.to === state.failTo) throw new Error('mail to ' + state.failTo + ' refused')
        state.sent.push(mail)
      },
    },
    Utilities: {
      getUuid: () => randomUUID(),
      base64Decode: (text: string) => Array.from(Buffer.from(text, 'base64')),
      newBlob: (bytes: number[], mime: string, name: string) => ({ bytes, mime, name, getName: () => name }),
      formatDate: (date: Date, tz: string, fmt: string) => {
        // checked by shape, not instanceof: the script's Dates come from the sandbox's own Date
        if (!date || typeof date.getTime !== 'function' || isNaN(date.getTime())) throw new Error('Invalid Date')
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: tz,
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(date)
        return fmt && parts ? parts : ''
      },
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (text: string) => {
        const out = {
          text,
          setMimeType: () => out,
          getContent: () => text,
        }
        return out
      },
    },
    ScriptApp: {
      getProjectTriggers: () => [],
      deleteTrigger: () => undefined,
      newTrigger: () => {
        const chain = { timeBased: () => chain, everyMinutes: () => chain, create: () => ({}) }
        return chain
      },
    },
  }

  const ctx = createContext(context)
  const source = FILES.map((f) => readFileSync(join(DIR, f), 'utf8')).join('\n;\n')
  runInContext(source, ctx, { filename: 'apps-script/*.gs' })

  const harness = ctx as unknown as ScriptHarness
  const parse = (out: { getContent: () => string }) => JSON.parse(out.getContent())
  const handle = (raw: string) => parse((ctx as unknown as { doPost: (e: unknown) => { getContent: () => string } }).doPost({ postData: { contents: raw } }))

  return Object.assign(harness, {
    state,
    grid: () => grid,
    getLastRow: () => lastRow(),
    setCell,
    getCell: (r: number, c: number) => cell(r, c),
    post: (body: Record<string, unknown>) => handle(JSON.stringify(body)),
    postRaw: (raw: string) => handle(raw),
    date: (iso: string) => (runInContext('(s) => new Date(s)', ctx) as (s: string) => Date)(iso),
  })
}
