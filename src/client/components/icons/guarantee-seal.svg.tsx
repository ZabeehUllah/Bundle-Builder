import type { FC } from 'react'
import { SvgIcon, type SvgIconProps } from '@mui/material'

const SEAL_IMAGE = '/images/guarantee-seal.png'
const SEAL_SIZE = 312

const IconGuaranteeSeal: FC<SvgIconProps> = (props) => (
  <SvgIcon
    viewBox={`0 0 ${SEAL_SIZE} ${SEAL_SIZE}`}
    titleAccess="100% Wyze satisfaction guarantee"
    {...props}
  >
    <image href={SEAL_IMAGE} width={SEAL_SIZE} height={SEAL_SIZE} />
  </SvgIcon>
)

export { IconGuaranteeSeal }
