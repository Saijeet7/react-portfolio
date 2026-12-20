import styled from "styled-components";

export const PageShell = styled.div`
  width: min(1288px, 100%);
  margin: 0 auto;
  padding: 0 32px 32px;

  @media (max-width: 720px) {
    padding: 0 20px 20px;
  }
`;

export const MainColumn = styled.main`
  min-width: 0;
  width: 100%;
`;
