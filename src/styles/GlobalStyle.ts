import { createGlobalStyle } from "styled-components";
import { darkVariables, lightVariables } from "@/styles/tokens";

export const GlobalStyle = createGlobalStyle`
  :root {
    ${lightVariables}
  }

  @media (prefers-color-scheme: dark) {
    :root {
      ${darkVariables}
    }
  }

  :root[data-theme="light"] {
    ${lightVariables}
  }

  :root[data-theme="dark"] {
    ${darkVariables}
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
    -webkit-text-size-adjust: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }

  body {
    font-family: "Manrope Variable", "Manrope Fallback", system-ui, -apple-system,
      "Segoe UI", sans-serif;
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.fontColor};
    min-height: 100vh;
    overflow-x: clip;
  }

  h1,
  h2,
  h3,
  h4 {
    font-weight: 500;
    letter-spacing: -0.025em;
    line-height: 1.12;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  ol,
  ul {
    list-style: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  a {
    color: inherit;
  }

  button,
  input,
  textarea {
    font: inherit;
    color: inherit;
  }

  :focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.focusRing};
    border-radius: 4px;
  }

  /* Moving between pages: a short fade. */
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 0.18s;
  }

  @media (prefers-reduced-motion: reduce) {
    ::view-transition-old(root),
    ::view-transition-new(root) {
      animation: none;
    }
  }

  .screen-reader-text {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    width: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    white-space: nowrap;
  }

  a.screen-reader-text:focus {
    clip: auto;
    width: auto;
    height: auto;
    margin: 0;
    top: 12px;
    left: 12px;
    z-index: 1000;
    padding: 10px 16px;
    border-radius: 8px;
    background: ${({ theme }) => theme.fontColor};
    color: ${({ theme }) => theme.body};
    text-decoration: none;
    font-weight: 600;
  }

  ::selection {
    background: ${({ theme }) => theme.fontColor};
    color: ${({ theme }) => theme.body};
  }
`;
