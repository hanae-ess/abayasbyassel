import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Star from "@mui/icons-material/Star";
import StarBorder from "@mui/icons-material/StarBorder";
import ShoppingCart from "@mui/icons-material/ShoppingCart";
import { getProduct } from "../services/api";
import { useStore } from "../context/store";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await getProduct(id);
      setProduct(response.data.data);
      setSize(response.data.data.sizes?.[0] || "");
      setColor(response.data.data.colors?.[0]?.name || "");
    } catch (error) {
      console.error(error);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!size || !color) {
      toast.error("Please select size and color");
      return;
    }
    addToCart(product, quantity, size, color);
    toast.success("Added to cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <div className="bg-secondary rounded-lg overflow-hidden h-96 md:h-full">
              <img
                src={product.images?.[0] || "/placeholder.jpg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 flex gap-2">
              {product.images?.map((img, i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-secondary rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-accent"
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-accent font-semibold mb-2">Premium Collection</p>
            <h1 className="text-4xl font-bold text-primary mb-2">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) =>
                  i < Math.round(product.rating)
                    ? <Star key={i} />
                    : <StarBorder key={i} />
                )}
              </div>
              <span className="text-gray-600">
                ({product.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <p className="text-4xl font-bold text-accent mb-6">${product.price}</p>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Material & Care */}
            <div className="mb-6 space-y-2">
              {product.material && (
                <p className="text-sm">
                  <span className="font-semibold">Material:</span> {product.material}
                </p>
              )}
              {product.care && (
                <p className="text-sm">
                  <span className="font-semibold">Care:</span> {product.care}
                </p>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <label className="block font-semibold mb-3">Select Size</label>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 border-2 rounded-lg transition ${
                        size === s
                          ? "border-accent bg-accent text-primary"
                          : "border-gray-300 hover:border-accent"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <label className="block font-semibold mb-3">Select Color</label>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      className={`flex items-center gap-2 px-4 py-2 border-2 rounded-lg transition ${
                        color === c.name
                          ? "border-accent"
                          : "border-gray-300"
                      }`}
                    >
                      <div
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: c.code }}
                      ></div>
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="block font-semibold mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-accent"
                >
                  -
                </button>
                <span className="text-xl font-bold">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-accent"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock Status */}
            <p className={`mb-6 font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn btn-primary w-full py-3 text-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <ShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
