import styled from "styled-components";

const Spacer = styled.div`
  min-height: 70vh;
`;

/** Keeps layout height while a route chunk loads; intentionally blank. */
export const PageSkeleton = () => <Spacer aria-hidden="true" />;
