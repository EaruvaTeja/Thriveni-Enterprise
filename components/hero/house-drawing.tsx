import React from 'react'
import { buildEraser, buildHouse, type ShapeNode } from '@/lib/iso'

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

// Blanks the contour lines where the house and the controls are (see map-cuts.tsx).
export const Eraser: React.FC = () => (
  <svg id="eraser" viewBox="0 0 760 560" aria-hidden="true">
    {buildEraser().map((node, i) => renderShape(node, `e${i}`))}
  </svg>
)
