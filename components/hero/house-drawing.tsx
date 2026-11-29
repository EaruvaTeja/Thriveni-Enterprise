import React from 'react'
import { buildHouse, type ShapeNode } from '@/lib/iso'

// Server-rendered, so the drawing is there without JavaScript (plan 9.7).
// Shapes come from lib/iso.ts, which ports the design's script.

function renderShape(node: ShapeNode, key: string): React.ReactElement {
  const children = node.children?.map((child, i) => renderShape(child, `${key}.${i}`))
  const props = { ...node.props, key }
  return React.createElement(node.tag, props, node.text ?? children)
}

export const HouseDrawing: React.FC = () => (
  <svg
    id="house"
    viewBox="0 0 760 560"
    role="img"
    aria-label="Exploded isometric house: accounts, drawings, construction and solar layers, with a website floating beside it"
  >
    {buildHouse('cons').map((node, i) => renderShape(node, `g${i}`))}
  </svg>
)
