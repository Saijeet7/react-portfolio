import styled from "styled-components";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const Track = styled.div`
  position: fixed;
  inset: 0 0 auto 0;
  height: 3px;
  z-index: 1000;
  background: transparent;
  pointer-events: none;
`;

const Bar = styled.div<{ $progress: number }>`
  height: 100%;
  width: ${({ $progress }) => `${$progress * 100}%`};
  background: linear-gradient(90deg, ${({ theme }) => theme.accent}, #ff9a3c);
  transition: width 0.1s linear;
`;

export const ScrollProgress = () => {
  const progress = useScrollProgress();
  return (
    <Track aria-hidden="true">
      <Bar $progress={progress} />
    </Track>
  );
};
