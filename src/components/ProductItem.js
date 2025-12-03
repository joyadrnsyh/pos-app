import React, { useState, useContext } from "react";
import { POSContext } from "../context/POSContext";

const ProductItem = ({ product }) => {
  const { addToCart } = useContext(POSContext);
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="border p-3 rounded-sm flex flex-col items-center">
      <img src={product.image} alt={product.name} className="mb-2 w-24 h-24 object-cover rounded-xs" />
      <h3 className="font-semibold">{product.name}</h3>
      <p>Rp {product.price}</p>
      <input
        type="number"
        className="border w-20 text-center mt-2 mb-2 rounded-sm"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(parseInt(e.target.value))}
      />
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded-sm hover:bg-blue-600"
        onClick={() => addToCart(product, quantity)}
      >
        Add
      </button>
    </div>
  );
};

export default ProductItem;
