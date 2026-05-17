import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Piling & Foundation Machinery Automation Specialists</h1>

        <p>
          Expert solutions for ABI machines, Rotary Drilling Rigs, Vibro
          Hammers, Power Packs, PLC Systems, CANbus Diagnostics, Electrical
          Troubleshooting, and HMI Integration.
        </p>

        <div className="hero-buttons">
          <Link to="/services" className="btn">
            Explore Services
          </Link>

          <Link to="/contact" className="btn btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
