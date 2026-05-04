import React, { useState, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Home() {
  const [data, setData] = useState([]);
  const fetchData = async () => {
    const result = await fetch('/restaurent.json');
    const data = await result.json();
    console.log(data);
    setData(data.restaurants);
  }
  useEffect(() => {
    fetchData();
  }, []);

  const scrollToRestaurants = () => {
    setTimeout(() => {
      const restaurantsSection = document.getElementById('restaurants-section');
      console.log('Scrolling to restaurants section:', restaurantsSection);
      if (restaurantsSection) {
        const yOffset = -80; // Adjust for navbar height
        const y = restaurantsSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        console.log('Restaurants section not found');
      }
    }, 100);
  };

  return (
    <div className="container-fluid">
      {/* Hero Section */}
      <div className="hero-section bg-primary text-white py-5 mb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">Delicious Food Delivered</h1>
              <p className="lead mb-4">
                Discover amazing restaurants and order your favorite meals with just a few clicks.
                Fast delivery, great taste, and excellent service.
              </p>
              <button className="btn btn-light btn-lg me-3" onClick={scrollToRestaurants}>Explore Restaurants</button>
              <button className="btn btn-outline-light btn-lg">Learn More</button>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=400&fit=crop" 
                alt="Delicious food" 
                className="img-fluid rounded shadow"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Restaurants Section */}
      <div className="container" id="restaurants-section">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-dark mb-3">Featured Restaurants</h2>
          <p className="lead text-muted">Choose from our curated selection of top-rated restaurants</p>
        </div>

        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {data.map((item) => (
            <Col key={item.id}>
              <Card className="h-100 shadow-sm restaurant-card">
                <div className="position-relative">
                  <Card.Img 
                    variant="top" 
                    src={item.photograph} 
                    alt={item.name}
                    className="restaurant-image"
                  />
                  <div className="cuisine-badge">
                    <span className="badge bg-primary">{item.cuisine_type}</span>
                  </div>
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-dark fw-bold mb-2">{item.name}</Card.Title>
                  <Card.Text className="text-muted small mb-3">
                    📍 {item.neighborhood}
                  </Card.Text>
                  <div className="mt-auto">
                    <div className="d-flex gap-2">
                      <Link to={`/view/${item.id}`} className="btn btn-outline-primary flex-fill">
                        View Details
                      </Link>
                      <Link to={`/order/${item.id}`} className="btn btn-primary flex-fill">
                        Order Now
                      </Link>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}

export default Home;

