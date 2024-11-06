import styled from 'styled-components'
export const Article = styled.article`
  min-width: 0;
  width: 100%;
  font-size: 1rem;
  line-height: 1.75;
  section:first-child {
    padding: 8rem 10%;
    color: #fff;
    background-size: cover;
    background-position: 50%;
    background-repeat: no-repeat;
    h1 {
      font-size: 44px;
    }
  }
  section + section {
    padding: 3.5rem 10%;
    background-image: linear-gradient(180deg, #f4f4f4 0%, #ffffff 100%);
  }
  h1 {
    font-weight: 600;
    margin-bottom: .8888889em;
    font-size: 2.25em;
  }
  h2 {
    border-top: 1px solid #ebebeb;
    padding-top: 2.5rem;
    margin-top: 2em;
    margin-bottom: 1em;
    font-weight: 600;
    font-size: 1.5em;
  }
  h2 > a:hover {
    color: #68b5fb;
  }
  h2 > a > svg {
    margin-left: .375rem;
    opacity: 0;
    height: 0.7em;
    width: 0.7em;
  }
  h2 > a:hover > svg {
    margin-left: .375rem;
    opacity: 1;
  }
  sup {
    margin-right: .25rem;
    font-weight: 700;
    font-size: .8298755187em;
  }
  a {
    transition: color .2s ease;
    font-size: inherit;
  }
  p {
    margin: 1.25em 0;
  }
  p > a {
    color: #52a8ff;
  }
  p > a:hover {
    color: #68b5fb;
  }
  ul {
    padding-left: 12px;
    margin: 1.25em 0;
  }
  li {
    padding-left: 12px;
    margin: .5em 0;
  }
  li::before {
    content: "-";
    color: #666;
    position: absolute;
    margin-left: -22px;
    margin-top: -1px;
  }
  figure {
    border-bottom: 1px solid #ebebeb;
    margin: 2em 0px;
  }
  img {
    display: block;
    margin-right: auto;
    height: auto;
    max-width: 100%;
    border-radius: .375rem;
    border: 1px solid  #ebebeb;
    background-color: #f2f2f2;
  }
  figcaption {
    margin: 12px 0px;
    font-size: 0.829876em;
  }
  code {
    border: 1px solid #3e3c3c;
    padding: .12em .25em;
    font-size: .875em;
    border-radius: .375rem;
    line-height: 1.2;
    font-family: monospace;
    background-color: #f7f7f7;
  }
`
