import "bootstrap/dist/css/bootstrap.min.css";
import "./Footer.css";
import Container from "react-bootstrap/Container";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa";
import logo from "../../imag/logo.png";


function Footer() {
  return (
    <footer className="bg-dark text-light py-2 mt-3">
      <Container>
        <div className="row text-center text-md-start">
          {/* Cột 1: Logo */}
          <div className="col-md-3 mb-4 footer-logo text-center">
            <img
              src={logo}
              alt="My Store Logo"
              className="footer-logo-img mb-3"
            />
            <p className="text-light">Friendly rental</p>
            
          </div>

          {/* Cột 2: Company */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Company</h5>
            <ul className="list-unstyled">
              
              <li><a href="/home" className="footer-link">Store system</a></li>
              <li><a href="https://coccoc.com/search?query=translate" className="footer-link">Online shopping and payment</a></li>
              <li><a href="https://coccoc.com/search?query=translate" className="footer-link">Online installment shopping</a></li>
              
            </ul>
          </div>

          {/* Cột 3: Chính sách */}
          <div className="col-md-3 mb-4">
          <a href="/policy" className="text-decoration-none text-light">
            <h5 className="fw-bold mb-3">Policy</h5>
            </a>
           <ul className="list-unstyled">
  <li>
    <a href="/policy#termsofuse" className="footer-link">
      Terms of Use
    </a>
  </li>
  <li>
    <a href="/policy#deliverypolicy" className="footer-link">
      Delivery Policy
    </a>
  </li>
  <li>
    <a href="/policy#returnpolicy" className="footer-link">
      Return Policy
    </a>
  </li>
  <li>
    <a href="/policy#personal" className="footer-link">
      Personal Information Privacy Policy
    </a>
  </li>
  <li>
    <a href="/policy#warrantypolicy" className="footer-link">
      Warranty Policy
    </a>
  </li>
</ul>

          </div>

          {/* Cột 4: Liên hệ */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Contact</h5>
            <p>
              <FaMapMarkerAlt className="text-warning me-2" />
              <a
                href="https://maps.app.goo.gl/v9BQwSEKPTzYPPta7"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-warning"
              >
                No. 10, Tran Phu, Ha Dong, Hanoi
              </a>
            </p>
            <p><FaPhoneAlt className="text-warning me-2" />Telephone: 0974681704</p>
            <p><FaEnvelope className="text-warning me-2" />Email: Quangviet12204@gmail.com</p>

            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
              <a href="https://coccoc.com/search?query=translate" className="social-icon"><FaFacebook /></a>
              <a href="https://coccoc.com/search?query=translate" className="social-icon"><FaYoutube /></a>
              <a href="https://coccoc.com/search?query=translate" className="social-icon"><FaTiktok /></a>
            </div>
          </div>
        </div>
        <p> © 2025 Product Management. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;
