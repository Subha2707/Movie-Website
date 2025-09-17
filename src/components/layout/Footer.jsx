// Footer.jsx
import { NavLink } from "react-router-dom";


export const Footer = () => {
  return (
    <footer>
      <div className="container footer-container">
        {/* Left Section */}
        <div className="content_1">
          <img src="/images/logo.jpg" alt="Logo" className="footer-logo"/>
          <p>
            Welcome to Subhadip EcomStore, your ultimate destination for
            cutting-edge gadgets!
          </p>
          <div className="payment-icons">
            <img src="/images/visa.png" alt="Visa" />
            <img src="/images/mastercard.png" alt="MasterCard" />
            <img src="/images/paypal.png" alt="PayPal" />
            <img src="/images/amex.png" alt="Amex" />
          </div>
        </div>

        {/* Shopping Links */}
        <div className="content_2">
          <h4>SHOPPING</h4>
          <NavLink to="#">Computer Store</NavLink>
          <NavLink to="#">Laptop Store</NavLink>
          <NavLink to="#">Accessories</NavLink>
          <NavLink to="#">Sales & Discount</NavLink>
        </div>

        {/* Experience Links */}
        <div className="content_3">
          <h4>Experience</h4>
          <NavLink to="#">Contact Us</NavLink>
          <NavLink to="#">Payment Method</NavLink>
          <NavLink to="#">Delivery</NavLink>
          <NavLink to="#">Return and Exchange</NavLink>
        </div>

        {/* Newsletter */}
        <div className="content_4">
          <h4>NEWSLETTER</h4>
          <p>Be the first to know about new arrivals, sales & promos!</p>
          <div className="f-mail">
            <input type="email" placeholder="Your Email" />
            <i className="bx bx-right-arrow-alt"></i>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="f-design">
        <p className="f-design-txt">
          Design and Code by Subhadip Dey
        </p>
      </div>
    </footer>
  );
};
