import React from "react";
import { Link } from "react-scroll"; // 👈 use react-scroll, not react-router-dom
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="banner">
          <div className="top">
            <h1 className="heading">ABOUT US</h1>
            <p>The only thing we are serious about is food.</p>
          </div>

          <p className="mid">
            "Pure veg, pure joy! 🌱 At VEGDELIGHTS, we serve fresh, flavorful, 
            and soulful dishes made to delight every bite. Come taste the happiness!"
          </p>

          {/* ✅ Fixed Link */}
          <Link to="menu" spy={true} smooth={true} duration={500}>
            Explore Menu{" "}
            <span>
              <HiOutlineArrowNarrowRight />
            </span>
          </Link>
        </div>

        <div className="banner">
          <img src="/about.png" alt="about" />
        </div>
      </div>
    </section>
  );
}

export default About;
