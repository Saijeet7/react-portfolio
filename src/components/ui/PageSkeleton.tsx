import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0% { opacity: 0.45; }
  50% { opacity: 0.85; }
  100% { opacity: 0.45; }
`;

const SkeletonWrap = styled.div`
  display: grid;
  gap: 18px;
  padding-top: 12px;
`;

const Block = styled.div<{ $height?: string; $width?: string }>`
  height: ${({ $height }) => $height ?? "18px"};
  width: ${({ $width }) => $width ?? "100%"};
  border-radius: 12px;
  background: ${({ theme }) => theme.surfaceElevated};
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

export const PageSkeleton = () => (
  <SkeletonWrap aria-hidden="true">
    <Block $width="40%" $height="14px" />
    <Block $width="70%" $height="42px" />
    <Block $height="90px" />
    <Block $height="180px" />
  </SkeletonWrap>
);
