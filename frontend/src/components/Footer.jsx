import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-accent mb-4">AbayasByAssel</h3>
            <p className="text-gray-300 text-sm">
              Elegant and sophisticated abayas for the modern woman. Quality, style, and tradition in every piece.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-accent mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link to="/shop" className="hover:text-accent transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-accent transition">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold text-accent mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-accent mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <FaPhone /> +1 (555) 000-0000
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope /> info@abayasbyassel.com
              </li>
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt /> New York, USA
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a href="#" className="text-accent hover:text-white transition">
              <FaFacebook size={24} />
            </a>
            <a href="#" className="text-accent hover:text-white transition">
              <FaInstagram size={24} />
            </a>
            <a href="#" className="text-accent hover:text-white transition">
              <FaTwitter size={24} />
            </a>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; 2024 AbayasByAssel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
