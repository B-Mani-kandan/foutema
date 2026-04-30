import CompanyImg from "../../assets/COMMON/AboutImg-1.webp";
import CompanyImgs from "../../assets/COMMON/AboutImg-2.webp";
import Company from "../../assets/COMMON/AboutsmallImg.webp";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h3 style={{ color: "#375aaa" }}>Reliable Automation Solutions</h3>
        <p>
          Foutema Automation Technology Pvt Ltd, established in 2025 with a
          registered capital of INR 20 million, is headquartered in China and
          operates its Indian entity from Chennai. The company is expanding its
          global footprint with branches.
        </p>
        <p>
          {" "}
          We specialize in SMT Spares, Consumables & Custom automation
          solution.Our offerings include assembly lines, packing lines, and
          tooling clamps (fixtures).We also provide consulting, system design,
          and turnkey engineering services.and also provide consulting, system
          design, and turnkey engineering services.
        </p>
        <p>
          Our solutions cater to consumer electronics, automotive, medical, and
          home appliances industries.At Foutema, we focus on efficiency,
          reliability, and quality.
        </p>
      </div>

      <div className="hero-right">
        <div className="card-main main-card">
          <img src={CompanyImg} alt="Main" />
        </div>

        <div className="small-card top-left">
          <img src={CompanyImgs} alt="User1" />
        </div>

        <div className="stat-card top-right">
          <h3>1000 +</h3>
          <p style={{ marginTop: "3px" }}>Client Connection</p>
        </div>
        <div className="stat-card middle-left">
          <h3>1k +</h3>
          <p style={{ marginTop: "3px" }}>Orders</p>
        </div>
        <div className="stat-card middle-right">
          <h3>1k +</h3>
          <p style={{ marginTop: "3px" }}>Benefits</p>
        </div>
        <div className="stat-card top-left-card">
          <h3>100 +</h3>
          <p style={{ marginTop: "3px" }}>Products</p>
        </div>

        <div className="small-card bottom-right">
          <img src={Company} alt="User2" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
