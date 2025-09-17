import styled from "styled-components";
import Button from "./Button";

const Card = styled.div`
  background-color: ${(props) => props.theme.cardBg};
  color: ${(props) => props.theme.text};
  border-radius: 0.75rem;
  box-shadow: ${(props) => props.theme.shadow};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  max-width: 10rem;
  transition: transform 0.2s, box-shadow 0.2s;
  &:hover {
    transform: scale(1.03);
    box-shadow: ${(props) => props.theme.hoverShadow};
  }
`;

const Img = styled.img`
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 0.5rem;
`;

const Title = styled.h3`
  font-size: 0.875rem;
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
`;

const Price = styled.p`
  font-weight: 600;
  color: ${(props) => props.theme.price};
  font-size: 0.875rem;
`;

const Tag = styled.span`
  font-size: 0.625rem;
  padding: 0.125rem 0.5rem;
  border-radius: 0.25rem;
  background-color: ${(props) => props.theme.tagBg};
  color: ${(props) => props.theme.tagText};
`;

const Rating = styled.span`
  font-size: 0.75rem;
  color: #facc15;
`;

const Info = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export default function ProductCard({ product, onAdd }) {
  return (
    <Card tabIndex={0}>
      <Img src={product.image} alt={product.title} loading="lazy" />
      <Title>{product.title}</Title>
      <Price>{product.price}</Price>
      <Info>
        <Rating>{"★".repeat(product.rating)}</Rating>
        {product.tag && <Tag>{product.tag}</Tag>}
      </Info>
      <Button variant="solid" onClick={onAdd}>
        Adicionar
      </Button>
    </Card>
  );
}
