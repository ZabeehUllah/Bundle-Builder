import type { FC } from 'react'
import { SvgIcon, type SvgIconProps } from '@mui/material'

const CELL_X = [6.01465, 12.9712, 19.9277]
const CELL_Y = [10.6522, 16.3043, 21.9565]
const CELL_WIDTH = 4.05735
const CELL_HEIGHT = 3.0435

const IconStepExtraProtection: FC<SvgIconProps> = (props) => (
  <SvgIcon viewBox="0 0 30 30" {...props}>
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18.478 8.47826L14.9997 5L11.5215 8.47826" />
      {CELL_Y.flatMap((y) =>
        CELL_X.map((x) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={CELL_WIDTH}
            height={CELL_HEIGHT}
            rx={CELL_HEIGHT / 2}
          />
        )),
      )}
    </g>
  </SvgIcon>
)

export { IconStepExtraProtection }
