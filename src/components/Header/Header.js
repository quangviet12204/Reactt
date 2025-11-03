import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Header.css";
function Header() {
  return (
    <Navbar expand="lg" bg="dark" variant="dark" fixed="top">
      <Container>
        <Navbar.Brand className="fw-bold "><i className=" me-2 fs-4"></i>My Store</Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavLink to="/home" className="nav-link nav-link-custom fw-bold mx-2">
              Home
            </NavLink>
            <NavLink to="/product" className="nav-link nav-link-custom fw-bold mx-2">
              Products
            </NavLink>
            <NavLink to="/aboutme" className="nav-link nav-link-custom fw-bold mx-2">
              About Me
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
