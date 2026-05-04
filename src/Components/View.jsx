import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Button, Row, Col } from 'react-bootstrap';

function View() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetch('/restaurent.json');
      const data = await result.json();
      const selectedRestaurant = data.restaurants.find(item => item.id == id);
      setRestaurant(selectedRestaurant);
    };
    fetchData();
  }, [id]);

  if (!restaurant) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img variant="top" src={restaurant.photograph} alt={restaurant.name} />
            <Card.Body>
              <Card.Title>{restaurant.name}</Card.Title>
              <Card.Text>
                <strong>Cuisine:</strong> {restaurant.cuisine_type}<br />
                <strong>Neighborhood:</strong> {restaurant.neighborhood}<br />
                <strong>Address:</strong> {restaurant.address}
              </Card.Text>
              <Link to={`/order/${id}`}>
                <Button variant="primary">Order Now</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <h4>Operating Hours</h4>
          <ul>
            {Object.entries(restaurant.operating_hours).map(([day, hours]) => (
              <li key={day}><strong>{day}:</strong> {hours}</li>
            ))}
          </ul>
          <h4>Reviews</h4>
          {restaurant.reviews.map((review, index) => (
            <Card key={index} className="mb-2">
              <Card.Body>
                <Card.Title>{review.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{review.date} - Rating: {review.rating}</Card.Subtitle>
                <Card.Text>{review.comments}</Card.Text>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </div>
  );
}

export default View;
