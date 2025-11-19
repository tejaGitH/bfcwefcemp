import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Navigation = () => {
  const location = useLocation();
  
  // Don't show top navbar on employee dashboard since it has a sidebar
  if (location.pathname === '/employee') return null;

  return (
    <Navbar className="navbar-custom" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">BFC Connect</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Public Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/employee" className="btn btn-outline-light ms-2 px-3 rounded-pill">Employee Login</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
