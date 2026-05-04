import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Topbar() {
  return (
    <Navbar expand="lg" style={{ backgroundColor: 'var(--primary-teal)', boxShadow: '0 2px 10px var(--shadow-light)' }} variant="dark">
      <Container>
        <Navbar.Brand href="#home" style={{ fontWeight: '700', color: 'white' }}>🍽️ FoodieHub</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" style={{ color: 'rgba(255,255,255,0.9)' }}>Home</Nav.Link>
            <Nav.Link href="#menu" style={{ color: 'rgba(255,255,255,0.9)' }}>Menu</Nav.Link>
            <Nav.Link href="#orders" style={{ color: 'rgba(255,255,255,0.9)' }}>Orders</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Topbar;
