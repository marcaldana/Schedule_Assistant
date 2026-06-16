import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { useNavigate, Link, NavLink } from 'react-router-dom'

import './Menubar.css'

import pic from "../../../assets/images/Labuler_1.png"
function Menubar(props) {
    return (       
        
        <Navbar bg="dark" expand="lg" varient="dark" sticky="top">
            <Container>
                <Navbar.Brand as={NavLink} className="txtitalic" to="/">
                <img
                    src={pic}
                    width="50"
                    height="50"
                    className="d-inline-block align-top"
                    // alt="React Bootstrap logo"
                    />
                </Navbar.Brand>
                <Navbar.Brand as={NavLink} className="txtitalic" to="/">Labuler</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} className="menubg mar-right" to="/">Home</Nav.Link>
                        <Nav.Link as={NavLink} className="menubg mar-right" to="/about">About Me</Nav.Link>
                        <Nav.Link as={NavLink} className="menubg mar-right" to="/signup">SignUp</Nav.Link>
                        
                    </Nav>
                    <Nav.Item className="ml-auto">
                        <Nav.Link as={NavLink} className="menubg mar-right ml-auto" to="/signin">SignIn</Nav.Link>
                    </Nav.Item>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Menubar;