import React from 'react'

export type TransitionStatus = "entering" | "entered" | "exiting" | "exited"
export interface TransitionProps {
  in: boolean
  timeout: number | { enter?: number | undefined; exit?: number | undefined }
  children: React.ReactNode | ((status: TransitionStatus, delay: number) => React.ReactNode)
  unmountOnExit?: boolean
}
export const Transition: React.FC<TransitionProps> = props => {
  const { children, in: props_in, timeout: props_timeout, unmountOnExit } = props
  // states
  const [status, setStatus] = React.useState<TransitionStatus>("exited")
  // memos
  const timeout = React.useMemo(() => {
    let exit = 0, enter = 0
    switch (typeof props_timeout) {
      case 'number':
        exit = enter = props_timeout
        break
      case 'object':
        exit = Object.hasOwn(props_timeout, 'exit') ? props_timeout.exit : 0
        enter = Object.hasOwn(props_timeout, 'enter') ? props_timeout.enter : 0
        break
    }
    return { exit, enter }
  }, [props_timeout])
  const delay = React.useMemo(() => {
    switch (status) {
      case 'entering':
      case 'entered':
        return timeout.enter
      case 'exiting':
      case 'exited':
      default:
        return timeout.exit
    }
  }, [status, timeout])
  // callbacks
  const entered_handle = React.useCallback(() => setStatus('entered'), [])
  const exited_handle = React.useCallback(() => setStatus('exited'), [])
  // effects
  React.useMemo(() => {
    if (props_in) {
      switch (status) {
        case 'exited':
          setStatus('entering')
          break
        case 'entering':
          setTimeout(entered_handle, timeout.enter)
          break
      }
    } else {
      switch (status) {
        case 'entered':
          setStatus('exiting')
          break
        case 'exiting':
          setTimeout(exited_handle, timeout.exit)
          break
      }
    }
  }, [status, timeout, unmountOnExit, props_in])
  // render
  if (unmountOnExit && status === 'exited')
    return null
  return typeof children === 'function'
    ? children(status, delay)
    : children as any
}
export default Transition
