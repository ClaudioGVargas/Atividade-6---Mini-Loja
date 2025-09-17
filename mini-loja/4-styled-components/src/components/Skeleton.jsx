import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.4; }
  100% { opacity: 1; }
`;

const Card = styled.div`
  background-color: ${(props) => props.theme.cardBg};
  border-radius: 0.75rem;
  padding: 1rem;
  width: 100%;
  max-width: 10rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Block = styled.div`
  background-color: #ccc;
  border-radius: 0.25rem;
  animation: ${pulse} 1.5s infinite;
  height: ${(props) => props.height || "1rem"};
  width: ${(props) => props.width || "100%"};
`;

const ImgBlock = styled.div`
  background-color: #ccc;
  border-radius: 0.5rem;
  width: 100%;
  aspect-ratio: 1/1;
  animation: ${pulse} 1.5s infinite;
`;

export default function Skeleton() {
  return (
    <Card aria-hidden="true">
      <ImgBlock />
      <Block width="60%" />
      <Block width="30%" height="0.75rem" />
    </Card>
  );
}
