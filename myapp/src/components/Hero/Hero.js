import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>Simplifying <span>Compliance</span> for <br/> Research Analysts</h1>
        <p>Stay focused on your insights—we’ll handle the compliance.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Book a Consultation</button>
        </div>
      </div>
      <div className="hero-right"><div className="hero-image"></div></div>
    </section>
  );
}

export default Hero;