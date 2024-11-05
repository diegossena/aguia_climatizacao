import { Svg } from './styles'
import { IconProps } from '.'

export const IoMdMenu: React.FC<IconProps> = props => (
  <Svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 512 512"
    {...props}
  >
    <path d="M64 384h384v-42.666H64V384zm0-106.666h384v-42.667H64v42.667zM64 128v42.665h384V128H64z" />
  </Svg>
)
