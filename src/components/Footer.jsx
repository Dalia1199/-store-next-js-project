// import React from "react";

// const Footer = () => {
//   return (
//     <footer class="bg-dark text-white text-center py-3 mt-5">
//       <p class="mb-0">enjoy your day</p>
//     </footer>
//   );
// };

// export default Footer;
import React from "react";

const Footer = () => {
  return (
    <footer className="custom-footer mt-auto">
      <div className="container text-center">

        {/* Links */}
        <div className="footer-links mb-3">
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Icons */}
        <div className="footer-icons mb-3">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-twitter"></i>
        </div>

        {/* Text */}
        <p className="mb-0">thank you for visiting our store — Enjoy your day 💛</p>

      </div>
    </footer>
  );
};

export default Footer;