import React from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Footer() {
  return (
    <Navbar style={{ backgroundColor: 'var(--text-primary)', color: 'white' }} className="mt-5">
      <Container className="justify-content-center">
        <Navbar.Text style={{ color: 'rgba(255,255,255,0.8)' }}>
          © {new Date().getFullYear()} FoodieHub | Made with ❤️ for food lovers
        </Navbar.Text>
      </Container>
    </Navbar>
  );
}

export default Footer;
