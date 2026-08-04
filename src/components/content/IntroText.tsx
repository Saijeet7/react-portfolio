import styled from "styled-components";
import { motion } from "framer-motion";

const Wrap = styled(motion.div)`
  color: ${({ theme }) => theme.muted};
  font-family: "Manrope", sans-serif;
  font-size: clamp(0.95rem, 2vw, 1.1rem);
  font-weight: 500;
  margin: 36px 0 20px;
  line-height: 1.55;

  p {
    max-width: 560px;
  }
`;

interface IntroTextProps {
  text: string;
}

export const IntroText = ({ text }: IntroTextProps) => (
  <Wrap
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <p>{text}</p>
  </Wrap>
);
