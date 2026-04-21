import React from "react";

const Footer = () => {
  return (
    <footer className="custom-footer mt-auto">
      <div className="container">

        <div className="row text-center text-md-start">

          {/* About */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">our Store</h5>
            <p>Your one-stop shop for the best products online.</p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3 text-md-end text-center">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="footer-icons">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter"></i>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center pt-3 border-top mt-3">
          <p className="mb-0">© 2026 ourStore. All rights reserved 💛</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;