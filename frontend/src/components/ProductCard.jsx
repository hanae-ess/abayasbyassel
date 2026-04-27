import React from "react";
import Star from "@mui/icons-material/Star";
import StarBorder from "@mui/icons-material/StarBorder";
import ShoppingCart from "@mui/icons-material/ShoppingCart";
import Favorite from "@mui/icons-material/Favorite";
import { Link } from "react-router-dom";
import { useStore } from "../context/store";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);
  const [size, setSize] = React.useState(product.sizes?.[0] || "");
  const [color, setColor] = React.useState(product.colors?.[0]?.name || "");

  const handleAddToCart = () => {
    if (!size || !color) {
      toast.error("Please select size and color");
      return;
    }
    addToCart(product, 1, size, color);
    toast.success("Added to cart");
  };

  return (
    <div className="product-card group">
      <div className="relative overflow-hidden bg-secondary h-72">
        <img
          src={product.images?.[0] || "/placeholder.jpg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-accent transition-colors">
          <Favorite className="text-red-500" />
        </button>
      </div>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-bold text-lg text-primary hover:text-accent transition-colors truncate">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 my-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) =>
              i < Math.round(product.rating)
                ? <Star key={i} />
                : <StarBorder key={i} />
            )}
          </div>
          <span className="text-sm text-gray-500">({product.reviews?.length || 0})</span>
        </div>
        <p className="text-2xl font-bold text-accent mb-3">${product.price}</p>
        <div className="space-y-2 mb-3">
          {product.sizes && product.sizes.length > 0 && (
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select Size</option>
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}
          {product.colors && product.colors.length > 0 && (
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select Color</option>
              {product.colors.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <button
          onClick={handleAddToCart}
          className="btn btn-primary w-full flex items-center justify-center gap-2"
        >
          <ShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
