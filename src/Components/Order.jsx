import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Row, Col, Form } from 'react-bootstrap';

function Order() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    orderDetails: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetch('/restaurent.json');
      const data = await result.json();
      const selectedRestaurant = data.restaurants.find(item => item.id == id);
      setRestaurant(selectedRestaurant);
    };
    fetchData();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to a server
    console.log('Order submitted:', { restaurantId: id, ...formData });
    setSubmitted(true);
  };

  if (!restaurant) {
    return <div>Loading...</div>;
  }

  if (submitted) {
    return (
      <div className="container mt-4 text-center">
        <div className="alert alert-success" role="alert" style={{ backgroundColor: 'var(--accent-green)', color: 'white', border: 'none', borderRadius: '15px' }}>
          <h4 className="alert-heading">🎉 Order Successful!</h4>
          <p>Thank you for your order from {restaurant.name}. We'll contact you soon at {formData.phone}.</p>
          <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
          <p className="mb-0">Order Details: {formData.orderDetails}</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/')}>
          Place Another Order
        </Button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>Order from {restaurant.name}</h2>
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img variant="top" src={restaurant.photograph} alt={restaurant.name} />
            <Card.Body>
              <Card.Title>{restaurant.name}</Card.Title>
              <Card.Text>
                <strong>Cuisine:</strong> {restaurant.cuisine_type}<br />
                <strong>Address:</strong> {restaurant.address}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <h4>Place Your Order</h4>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Customer Name</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter your name" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control 
                type="tel" 
                placeholder="Enter phone number" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Order Details</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                placeholder="Describe your order" 
                name="orderDetails"
                value={formData.orderDetails}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Submit Order
            </Button>
          </Form>
        </Col>
      </Row>
    </div>
  );
}

export default Order;