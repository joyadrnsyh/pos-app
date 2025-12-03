import React, { useContext } from "react";
import { POSContext } from "../context/POSContext";

const CartItem = ({ item }) => {
  const { removeFromCart } = useContext(POSContext);

  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <p>{item.name}</p>
        <p>Qty: {item.quantity}</p>
      </div>
      <div className="flex items-center gap-2">
        <p>Rp {item.price * item.quantity}</p>
        <button
          className="bg-red-500 text-white px-2 py-1 rounded-sm hover:bg-red-600"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
