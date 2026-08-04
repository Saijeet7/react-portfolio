import { createGlobalStyle } from "styled-components";
import futuraRegularWoff2 from "@/fonts/Futura Regular.woff2";
import futuraRegularWoff from "@/fonts/Futura Regular.woff";
import futuraBoldWoff2 from "@/fonts/Futura Bold font.woff2";
import futuraBoldWoff from "@/fonts/Futura Bold font.woff";
import futuraLightWoff2 from "@/fonts/Futura Light font.woff2";
import futuraLightWoff from "@/fonts/Futura Light font.woff";

export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "Futura";
    src: url(${futuraRegularWoff2}) format("woff2"),
      url(${futuraRegularWoff}) format("woff");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Futura";
    src: url(${futuraBoldWoff2}) format("woff2"),
      url(${futuraBoldWoff}) format("woff");
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Futura";
    src: url(${futuraLightWoff2}) format("woff2"),
      url(${futuraLightWoff}) format("woff");
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }

  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: "Manrope", "Futura", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${({ theme }) => theme.body};
    background-image: ${({ theme }) => theme.bodyGradient};
    background-attachment: fixed;
    color: ${({ theme }) => theme.fontColor};
    transition: background-color 0.3s ease, color 0.3s ease;
    min-height: 100vh;
    letter-spacing: -0.01em;
  }

  body::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
    background-image:
      linear-gradient(${({ theme }) => theme.mesh} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.mesh} 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent);
  }

  #root {
    position: relative;
    z-index: 1;
  }

  body,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  ol,
  ul {
    font-size: inherit;
    font-weight: inherit;
  }

  ol,
  ul {
    list-style: none;
  }

  img {
    max-width: 100%;
    display: block;
  }

  a {
    color: inherit;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  :focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.focusRing};
  }

  .accessible-text,
  .screen-reader-text {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    top: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
  }

  .container {
    width: min(1210px, 100%);
    padding-left: 20px;
    padding-right: 20px;
    box-sizing: border-box;
    margin: 0 auto;
  }

  ::selection {
    background: ${({ theme }) => theme.accent};
    color: #fff;
  }
`;
