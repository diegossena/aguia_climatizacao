import styled from 'styled-components'
export * from '.'

export const Header = styled.header`
  position: sticky;
  top: 0;
`
export const HeaderContainer = styled.div`
  width: 80%;
  max-width: 1080px;
  margin: auto;
`
export const HeaderTop = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  row-gap: 4px;
  column-gap: 13px;
  background-color: #1a2451;
  padding: .75em 2rem;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  a, span {
    display: flex;
    align-items: center;
  }
  span {
    gap: 14px;
  }
  a {
    gap: 4px;
    transition: .4s ease;
    opacity: 1;
    &:hover {
      opacity: .7;
    }
  }
`
export const HeaderNav = styled.div`
  display: flex;
  align-items: center;

  transition: .4s ease;
  height: 138px;
  padding: 0 10%;
  @media (max-width: 980px) {
    height: 80px;
  }

  & > * {
    height: 100%;
  }
`