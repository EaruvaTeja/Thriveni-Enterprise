import React from 'react'
import { buildSolarRoof, nodesBounds, roofPanelCount, type ShapeNode } from '@/lib/iso'

// The roof beside the calculator results (plan 11.1, T6.2.2). Panels appear as the size grows.
// Decorative apart from the caption; the figures are in the results rows.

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

export function SolarRoof({ kw }: { kw: number }) {
  const count = roofPanelCount(kw)
  const nodes = buildSolarRoof(count)
  // The roof slab never changes size, so the picture keeps its frame as panels are added.
  const b = nodesBounds(nodes)
  const pad = 10
  return (
    <figure className="mx-auto w-full max-w-[280px] sm:max-w-[360px] lg:mx-0 lg:max-w-[420px] m-0">
      <svg
        className="block w-full h-auto"
        viewBox={`${b.x0 - pad} ${b.y0 - pad} ${b.x1 - b.x0 + pad * 2} ${b.y1 - b.y0 + pad * 2}`}
        role="img"
        aria-label={`Roof with ${count} panels`}
      >
        <Shapes nodes={nodes} />
      </svg>
      <figcaption className="mt-2 font-mono text-xs text-[var(--soft)]">
        Drawing is illustrative. {count} panels.
      </figcaption>
    </figure>
  )
}
