import styled from "styled-components";

const Note = styled.p`
  max-width: 660px;
  font-size: 1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.fontColorLight};
`;

export const ConfidentialWorkNote = () => (
  <Note>
    These are the projects I can show publicly. I've worked on more than 50
    sites in total, including other travel builds and white-label work for
    agencies in the US and Australia that I can't name. I also built the
    frontend for a private enterprise platform that loads, transforms and
    syncs asset data.
  </Note>
);
