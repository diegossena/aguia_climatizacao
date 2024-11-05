import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    border: 0;
    box-sizing: border-box;
    font-family: 'Roboto', -apple-system, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  button {
    cursor: pointer;
    background-color: transparent;
  }
  a {
    cursor: pointer;
    font-weight: 500;
    color: unset;
    text-decoration: unset;
  }
  ul { list-style-type: none; }
  img {
    max-width: 100%;
    max-height: 100%;
    height: auto;
    width: auto;
  }
  *[hidden] { display: none; }
`
