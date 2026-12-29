import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Logoimg from '../../logo2.jpg';
import '../../../style.css';
import { FaWhatsapp, FaInstagram, FaFacebookF, FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="myFooter">
      <Container>
        <Row className="py-4">
          <Col md={4} className="footerbox">
            <img src={Logoimg} alt="logo" />
            <h2>Shoe's Shop</h2>
            <p>Best quality shoes for men and women at the best price.</p>
          </Col>

          <Col md={4} className="footerbox">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/home">Home</a></li>
              <li><a href="/mens">Mens</a></li>
              <li><a href="/womens">Womens</a></li>
              <li><a href="/new">New Collections</a></li>
            </ul>
          </Col>

          <Col md={4} className="footerbox">
            <h4>Follow Us</h4>
            <div className="socialIcons">
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
              <a href="#" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="#" target="_blank" rel="noreferrer"><FaFacebookF /></a>
              <a href="#" target="_blank" rel="noreferrer"><FaXTwitter /></a>
            </div>
          </Col>
        </Row>

        <div className="copyright">
          © 2026 Shoe's Shop. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}