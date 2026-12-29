import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import'../../../style.css';

export default function Mainpage() {
  return (
    <div className="mainpage">

      {/* Hero Section */}
      <div className="hero">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1>WELCOME TO PUMA</h1>
              <h2>STEP INTO GREATNESS</h2>
              <p>
                Discover the latest collection of stylish
                and comfortable shoes for everyone.
              </p>
              <Button variant="dark" href="/mens">
                SHOP NOW
              </Button>
            </Col>

            <Col md={6}>
              <img
                src="/banner.jpg"
                alt="Puma Shoes"
                className="hero-image"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Categories */}
      <Container className="my-5">
        <h2 className="text-center mb-4">
          OUR COLLECTIONS
        </h2>

        <Row>
          <Col md={4} className="mb-3">
            <div className="category">
              <h3>MEN'S SHOES</h3>
              <Button href="/mens" variant="dark">
                Explore
              </Button>
            </div>
          </Col>

          <Col md={4} className="mb-3">
            <div className="category">
              <h3>WOMEN'S SHOES</h3>
              <Button href="/womens" variant="dark">
                Explore
              </Button>
            </div>
          </Col>

          <Col md={4} className="mb-3">
            <div className="category">
              <h3>NEW COLLECTIONS</h3>
              <Button href="/newcollections" variant="dark">
                Explore
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Offer Section */}
      <div className="offer text-center">
        <h2>NEW ARRIVALS</h2>
        <p>Find your perfect style with PUMA.</p>
        <Button variant="light" href="/newcollections">
          VIEW COLLECTION
        </Button>
      </div>

    </div>

  );
}