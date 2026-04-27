import React from "react";
import Flag from "@mui/icons-material/Flag";
import Favorite from "@mui/icons-material/Favorite";
import Public from "@mui/icons-material/Public";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="container text-center">
          <h1 className="text-5xl font-bold text-accent mb-4">About Us</h1>
          <p className="text-xl text-gray-300">
            Celebrating elegance, tradition, and modern fashion
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-secondary rounded-lg h-96"></div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              AbayasByAssel was founded with a vision to bring elegant, high-quality abayas to modern women who value both tradition and contemporary style. We believe that every woman deserves to feel confident and beautiful in her clothing.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our journey started with a passion for Islamic fashion and a commitment to excellence. Today, we serve customers worldwide with carefully curated collections that blend tradition with modern aesthetics.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Each piece is designed with meticulous attention to detail, using only the finest fabrics and materials to ensure comfort and durability.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg text-center">
              <Favorite className="text-4xl text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Quality</h3>
              <p className="text-gray-600">
                We never compromise on the quality of materials and craftsmanship.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg text-center">
              <Flag className="text-4xl text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Authenticity</h3>
              <p className="text-gray-600">
                Every design honors Islamic traditions while embracing modern fashion.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg text-center">
              <Public className="text-4xl text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Community</h3>
              <p className="text-gray-600">
                We believe in building a community of confident, stylish women.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-12">Meet the Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our dedicated team is passionate about creating beautiful, elegant abayas that celebrate Islamic fashion. With combined experience in fashion, design, and customer service, we're committed to delivering excellence.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
