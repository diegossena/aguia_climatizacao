import React from 'react'
import ReactDOM from 'react-dom'
import { Transition, TransitionProps } from '../Transition'
import * as S from './styles'
// types
export interface Props {
  show: boolean
  close: () => void
  children: TransitionProps['children']
}
// consts
const delay = 250
const timeout = { enter: 0, exit: delay }
const has_fade = false
// component
const Fade: React.FC<Props> = ({ show, close, children, ...props }) => {
  // effects
  React.useEffect(() => {
    if (show && !has_fade) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.removeAttribute('style')
      }
    }
  }, [show])
  // render
  if (!globalThis.document)
    return null
  return (
    <Transition in={show} timeout={timeout} unmountOnExit {...props}>
      {status => ReactDOM.createPortal(
        <>
          <S.Fade data-status={status} onClick={close} />
          {typeof children === 'function'
            ? children(status, delay)
            : React.isValidElement(children)
              ? React.cloneElement<any>(children, { 'data-status': status })
              : children}
        </>,
        document.body
      )}
    </Transition>
  )
}
export default Fade
