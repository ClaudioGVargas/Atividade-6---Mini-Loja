import styled from "styled-components";

const StyledButton = styled.button`
  width: 100%;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
  border: none;

  ${(props) =>
    props.variant === "solid" &&
    `
      background-color: ${props.theme.price};
      color: white;
      &:hover { opacity: 0.85; }
    `}
  ${(props) =>
    props.variant === "outline" &&
    `
      background: none;
      border: 1px solid ${props.theme.price};
      color: ${props.theme.price};
      &:hover { background: rgba(0,0,0,0.05); }
    `}
  ${(props) =>
    props.variant === "ghost" &&
    `
      background: none;
      color: ${props.theme.price};
      &:hover { background: rgba(0,0,0,0.05); }
    `}
`;

export default function Button({ children, onClick, variant }) {
  return (
    <StyledButton variant={variant} onClick={onClick}>
      {children}
    </StyledButton>
  );
}
