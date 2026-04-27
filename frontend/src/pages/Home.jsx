import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChevronRight from "@mui/icons-material/ChevronRight";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getAllProducts({ featured: true, limit: 8 });
      setProducts(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary to-dark text-white py-24">
        <div className="container flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-accent">
              Elegance Redefined
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover our exquisite collection of premium abayas designed for the modern Muslim woman.
            </p>
            <div className="flex gap-4">
              <Link to="/shop" className="btn btn-accent">
                Shop Now
              </Link>
              <button className="btn btn-outline border-accent text-accent hover:bg-accent">
                Learn More
              </button>
            </div>
          </div>
          <div className="flex-1">
            <div className="w-full h-96 bg-secondary rounded-lg shadow-2xl"></div>
          </div>
        </div>
      </section>

      {/* New Collection */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold mb-2">NEW COLLECTION</p>
            <h2 className="section-title">Latest Designs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Handpicked abayas featuring the latest designs and premium fabrics
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="flex justify-center mt-12">
            <Link to="/shop" className="btn btn-outline flex items-center gap-2">
              View All <ChevronRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Premium Quality", desc: "100% authentic premium fabrics" },
              { title: "Free Shipping", desc: "On orders over $100" },
              { title: "Easy Returns", desc: "30-day hassle-free returns" },
            ].map((feature, i) => (
              <div key={i} className="text-center">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-16">
        <div className="container grid md:grid-cols-2 gap-8">
          <div className="bg-accent text-primary rounded-lg p-8 flex flex-col justify-center">
            <p className="text-sm font-semibold mb-2">SPECIAL OFFER</p>
            <h3 className="text-4xl font-bold mb-4">Summer Collection</h3>
            <p className="mb-6 text-gray-700">
              Get up to 30% off on selected summer abayas
            </p>
            <Link to="/shop" className="btn btn-primary w-fit">
              Shop Now
            </Link>
          </div>
          <div className="bg-primary text-white rounded-lg p-8 flex flex-col justify-center">
            <p className="text-sm font-semibold mb-2">LIMITED TIME</p>
            <h3 className="text-4xl font-bold text-accent mb-4">New Launch</h3>
            <p className="mb-6 text-gray-300">
              Exclusive embroidered collection now available
            </p>
            <Link to="/shop?category=embroidered" className="btn btn-accent w-fit">
              Explore
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
