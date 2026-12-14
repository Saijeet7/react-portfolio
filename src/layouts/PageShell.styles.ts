import styled from "styled-components";

export const PageShell = styled.div`
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 0 24px 96px;

  @media (max-width: 520px) {
    padding: 0 20px 72px;
  }
`;

export const MainColumn = styled.main`
  min-width: 0;
  width: 100%;
`;
