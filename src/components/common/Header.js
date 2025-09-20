import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Navbar className="nav-underline" bg="primary" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Películas y Series - U. Digital de Antioquia
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/media">Media</Nav.Link>
            <Nav.Link as={Link} to="/generos">Géneros</Nav.Link>
            <Nav.Link as={Link} to="/directores">Directores</Nav.Link>
            <Nav.Link as={Link} to="/productoras">Productoras</Nav.Link>
            <Nav.Link as={Link} to="/tipos">Tipos</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;