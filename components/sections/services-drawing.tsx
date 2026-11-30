import React from 'react'
import { layerNodes, nodesBounds, type LayerKey, type ShapeNode } from '@/lib/iso'
import { serviceByIsoKey } from '@/content/services'
import './services.css'

// One layer of the house, enlarged (plan 10, T5.1.2). Decorative: the list of items is in the row.

function Shapes({ nodes }: { nodes: ShapeNode[] }) {
  return (
    <>
      {nodes.map((node, i) =>
        React.createElement(
          node.tag,
          { ...node.props, key: i } as React.SVGProps<SVGElement>,
          node.children ? <Shapes nodes={node.children} /> : node.text,
        ),
      )}
    </>
  )
}

export function LayerDrawing({
  layer,
  labels = false,
  className = '',
}: {
  layer: LayerKey
  labels?: boolean
  className?: string
}) {
  const service = serviceByIsoKey(layer)
  const nodes = layerNodes(layer)
  const b = nodesBounds(nodes)
  const pad = 14
  const x0 = b.x0 - pad
  const y0 = b.y0 - pad
  const w = b.x1 - b.x0 + pad * 2
  const h = b.y1 - b.y0 + pad * 2
  const items = labels ? service.includes : []
  const labelColumn = labels ? 230 : 0
  const rowH = h / Math.max(items.length, 1)
  const labelX = x0 + w + 20

  // Each leader starts at the drawing's right-most point in its band, so the dot sits on the shape.
  const anchorFor = (y: number) => {
    const band = b.points.filter(([, py]) => Math.abs(py - y) <= rowH / 2)
    return band.length ? Math.max(...band.map(([px]) => px)) : b.x1
  }

  return (
    <svg
      className={`block svc-drawing ${className}`.trim()}
      viewBox={`${x0} ${y0} ${w + labelColumn} ${h}`}
      aria-hidden="true"
      focusable="false"
    >
      <Shapes nodes={nodes} />
      {items.map((item, i) => {
        const y = y0 + rowH * (i + 0.5)
        const ax = anchorFor(y)
        return (
          <g key={item}>
            <circle cx={ax} cy={y} r={3.5} className="dotl" />
            <line x1={ax + 6} y1={y} x2={labelX - 8} y2={y} className="lbl" />
            <text x={labelX} y={y + 4} className="lb">
              {item}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
