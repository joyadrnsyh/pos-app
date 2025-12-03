import React, { useContext } from "react";
import Sidebar from "../components/Sidebar";
import ProductItem from "../components/ProductItem";
import CartItem from "../components/CartItem";
import { POSContext } from "../context/POSContext";

const Dashboard = () => {
  const { products, cart, totalPrice } = useContext(POSContext);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {products.map(product => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>

        <div className="border p-4 rounded-sm max-w-md">
          <h2 className="text-xl font-semibold mb-3">Cart</h2>
          {cart.length === 0 ? <p>Cart is empty</p> : cart.map(item => <CartItem key={item.id} item={item} />)}
          <h3 className="mt-3 font-bold">Total: Rp {totalPrice}</h3>
          {cart.length > 0 && (
            <button className="mt-2 w-full bg-green-500 text-white py-2 rounded-sm hover:bg-green-600">
              Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
