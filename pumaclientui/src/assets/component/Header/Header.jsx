import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import'../../../style.css';
import Logoimg from '../../../assets/logo2.jpg'
export default function Header() {
    const menuItems =[
        {menuid: 1, menuitems: "Home",menuLinks:"/home"},
        {menuid: 2, menuitems: "Mens",menuLinks:"/mens"},
        {menuid: 3, menuitems: "Womens",menuLinks:"/womens"},
        {menuid: 4, menuitems: "Newcollections",menuLinks:"/newcollections"},
        {menuid: 5, menuitems: "contact",menuLinks:"/contact"},
    ]
  return (
    <header className="myHeader">
        <Navbar bg="dark" data-bs-theme="dark" >
        <Container>
          <div className="logo ">
              <Navbar.Brand href="#home"> <img src={Logoimg} alt="logo"/></Navbar.Brand>
          </div>
            <div className="menu">
                 <Nav className="me-auto  ">
              {
                  menuItems.map((mi)=><Nav.Link key={mi.menuid} href="#home">{mi.menuitems}</Nav.Link>)
              }

          </Nav>
            </div>

        </Container>
      </Navbar>
      <br />

    </header>
  );
}