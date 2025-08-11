import { ChevronRight } from "lucide-react";
import "./Hero.css";
import heroimg from "../assets/images/fxxx.png";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Hero = () => {
  const investmentCategories = [
    { name: "Stocks" },
    { name: "Indices" },
    { name: "Metals" },
    { name: "Commodities" },
    { name: "ETF" },
  ];

  const brandLogos = [
    { name: "F", className: "facebook" },
    { name: "M", className: "mcdonalds" },
    { name: "T", className: "tesla" },
    { name: "G", className: "google" },
    { name: "A", className: "apple" },
  ];

  return (
    <div className="hero">
      <div className="hero-container">
        {/* Left content */}
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="highlight">Investing</span> Is
            <br />
            Even Better Now
          </h1>

          <p className="hero-subtitle">
            Providing you with the opportunity to invest in more than 100 assets
            for continuous income
          </p>

          {/* Brand logos */}
          <div className="brand-logos">
            <div className="De_logos">
              <div className="logo-circle facebook">
                <FaFacebookF />
              </div>
              <div className="logo-circle twitter">
                <FaTwitter />
              </div>
              <div className="logo-circle instagram">
                <FaInstagram />
              </div>
              <div className="logo-circle linkedin">
                <FaLinkedinIn />
              </div>
              <div className="logo-circle youtube">
                <FaYoutube />
              </div>
            </div>
            <div className="assets-badge">+100 assets</div>
          </div>

          {/* CTA Button */}
          <button className="cta-button">
            Start Investing
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Right content - Floating elements */}
        <div className="floating-elements">
          {/* Investment categories floating cards */}
          {investmentCategories.map((category) => (
            <div key={category.name} className="investment-category">
              {category.name}
            </div>
          ))}

          {/* image */}
          <div>
            <img src={heroimg} alt="stocks on mobile" className="img-c" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
