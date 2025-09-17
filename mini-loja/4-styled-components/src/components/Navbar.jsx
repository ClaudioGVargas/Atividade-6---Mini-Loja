import styled from "styled-components";

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: ${(props) => props.theme.bg};
  color: ${(props) => props.theme.text};
  display: flex;
  justify-content: center; /* 🔥 centraliza o container interno */
  align-items: center;
  padding: 0 1rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  z-index: 50;
`;

const NavContent = styled.div`
  width: 100%;
  max-width: 1280px; /* 🔥 limite central da navbar */
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  font-weight: bold;
  font-size: 1.125rem;
`;

const Button = styled.button`
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  border: 1px solid #ccc;
  background: none;
  color: ${(props) => props.theme.text};
  cursor: pointer;
`;

const CartBadge = styled.span`
  position: absolute;
  top: -0.5rem;
  right: -0.5rem;
  width: 1rem;
  height: 1rem;
  background-color: red;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.625rem;
`;

const CartIcon = styled.div`
  position: relative;
  cursor: pointer;
`;

export default function Navbar({ cartCount = 0, toggleTheme, dark }) {
  return (
    <Nav>
      <NavContent>
        <Title>Mini Loja - 4 Styled</Title>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Button onClick={toggleTheme}>
            {dark ? "🌙 Dark" : "☀️ Light"}
          </Button>
          <CartIcon>
            🛒
            {cartCount > 0 && <CartBadge>{cartCount}</CartBadge>}
          </CartIcon>
        </div>
      </NavContent>
    </Nav>
  );
}

