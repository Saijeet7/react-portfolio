import styled, { keyframes } from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faDatabase,
  faDumbbell,
  faLaptopCode,
  faLayerGroup,
  faMountain,
  faMugHot,
  faMusic,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFigma,
  faGithub,
  faReact,
  faWordpress,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

const drift = keyframes`
  0%, 100% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }
  50% {
    transform: translate3d(0, -14px, 0) rotate(6deg);
  }
`;

const Scene = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
`;

const Floater = styled.div<{
  $top: string;
  $left: string;
  $size: string;
  $delay: string;
  $duration: string;
  $opacity: number;
}>`
  position: absolute;
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  color: ${({ theme }) => theme.accent};
  opacity: ${({ $opacity }) => $opacity};
  animation: ${drift} ${({ $duration }) => $duration} ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
  backdrop-filter: blur(6px);

  svg {
    width: 46%;
    height: auto;
  }
`;

interface FloaterItem {
  icon: IconDefinition;
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
  opacity: number;
  label: string;
}

const items: FloaterItem[] = [
  {
    icon: faCode,
    label: "Code",
    top: "12%",
    left: "7%",
    size: "44px",
    delay: "0s",
    duration: "7.5s",
    opacity: 0.42,
  },
  {
    icon: faGithub,
    label: "GitHub",
    top: "18%",
    left: "84%",
    size: "48px",
    delay: "1.1s",
    duration: "8.2s",
    opacity: 0.38,
  },
  {
    icon: faReact,
    label: "React",
    top: "34%",
    left: "90%",
    size: "42px",
    delay: "0.4s",
    duration: "7.1s",
    opacity: 0.36,
  },
  {
    icon: faWordpress,
    label: "WordPress",
    top: "48%",
    left: "3%",
    size: "40px",
    delay: "1.6s",
    duration: "8.8s",
    opacity: 0.34,
  },
  {
    icon: faMusic,
    label: "Music",
    top: "66%",
    left: "10%",
    size: "40px",
    delay: "0.6s",
    duration: "6.8s",
    opacity: 0.34,
  },
  {
    icon: faDumbbell,
    label: "Training",
    top: "58%",
    left: "88%",
    size: "46px",
    delay: "1.8s",
    duration: "7.8s",
    opacity: 0.38,
  },
  {
    icon: faMugHot,
    label: "Coffee",
    top: "80%",
    left: "46%",
    size: "42px",
    delay: "0.9s",
    duration: "9s",
    opacity: 0.34,
  },
  {
    icon: faMountain,
    label: "Himalaya",
    top: "28%",
    left: "14%",
    size: "38px",
    delay: "2s",
    duration: "8.4s",
    opacity: 0.3,
  },
  {
    icon: faFigma,
    label: "Figma",
    top: "10%",
    left: "48%",
    size: "36px",
    delay: "1.4s",
    duration: "7.4s",
    opacity: 0.28,
  },
  {
    icon: faDatabase,
    label: "Data",
    top: "72%",
    left: "78%",
    size: "38px",
    delay: "2.4s",
    duration: "8s",
    opacity: 0.3,
  },
  {
    icon: faSearch,
    label: "SEO",
    top: "42%",
    left: "78%",
    size: "36px",
    delay: "0.8s",
    duration: "7.6s",
    opacity: 0.28,
  },
  {
    icon: faLaptopCode,
    label: "Build",
    top: "86%",
    left: "18%",
    size: "40px",
    delay: "1.9s",
    duration: "8.5s",
    opacity: 0.3,
  },
  {
    icon: faLayerGroup,
    label: "Delivery",
    top: "52%",
    left: "52%",
    size: "34px",
    delay: "2.7s",
    duration: "9.2s",
    opacity: 0.24,
  },
];

export const FloatingIcons = () => (
  <Scene aria-hidden="true">
    {items.map((item) => (
      <Floater
        key={`${item.label}-${item.left}`}
        $top={item.top}
        $left={item.left}
        $size={item.size}
        $delay={item.delay}
        $duration={item.duration}
        $opacity={item.opacity}
      >
        <FontAwesomeIcon icon={item.icon} />
      </Floater>
    ))}
  </Scene>
);
