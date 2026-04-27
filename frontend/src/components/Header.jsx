import React, { useState } from "react";
import { Link } from "react-router-dom";
import ShoppingCart from "@mui/icons-material/ShoppingCart";
import Person from "@mui/icons-material/Person";
import Menu from "@mui/icons-material/Menu";
import Close from "@mui/icons-material/Close";
import Search from "@mui/icons-material/Search";
import { useStore } from "../context/store";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cart = useStore((state) => state.cart);
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const user = useStore((state) => state.user);

  const cartTotal = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-accent">AbayasByAssel</h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-accent transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-accent transition">
            Shop
          </Link>
          <Link to="/about" className="hover:text-accent transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-accent transition">
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-dark rounded-lg transition">
            <Search fontSize="small" />
          </button>
          <Link to="/cart" className="relative p-2 hover:bg-dark rounded-lg transition">
            <ShoppingCart fontSize="small" />
            {cartTotal > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-primary rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cartTotal}
              </span>
            )}
          </Link>
          {isAuthenticated ? (
            <Link to="/account" className="p-2 hover:bg-dark rounded-lg transition">
              <Person fontSize="small" />
            </Link>
          ) : (
            <Link to="/login" className="btn btn-accent text-sm">
              Login
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-dark p-4 space-y-3 border-t border-gray-700">
          <Link
            to="/"
            className="block hover:text-accent transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="block hover:text-accent transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="block hover:text-accent transition"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="block hover:text-accent transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          {isAuthenticated && (
            <Link
              to="/account"
              className="block hover:text-accent transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Account
            </Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
