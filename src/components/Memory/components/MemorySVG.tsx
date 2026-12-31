import { FC } from 'react'

interface Props {
  size: number | string
}

const MemorySVG: FC<Props> = ({ size }) => {
  const coordinateSize = Number.parseFloat(String(size)) || 100
  const squareSize = coordinateSize / 2.8
  const inset = coordinateSize / 12
  const cornerRadius = squareSize / 5
  const strokeWidth = squareSize / 10
  const farCorner = coordinateSize - inset - squareSize

  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      x="0px"
      y="0px"
      width={size}
      height={size}
      fill="currentColor"
      viewBox={`0 0 ${coordinateSize} ${coordinateSize}`}
    >
      <rect
        x={inset}
        y={inset}
        width={squareSize}
        height={squareSize}
        rx={cornerRadius}
        ry={cornerRadius}
      />
      <rect
        x={farCorner}
        y={inset}
        width={squareSize}
        height={squareSize}
        rx={cornerRadius}
        ry={cornerRadius}
      />
      <rect
        x={inset}
        y={farCorner}
        width={squareSize}
        height={squareSize}
        rx={cornerRadius}
        ry={cornerRadius}
      />
      <rect
        x={farCorner}
        y={farCorner}
        width={squareSize}
        height={squareSize}
        rx={cornerRadius}
        ry={cornerRadius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="none"
      />
    </svg>
  )
}

export default MemorySVG
