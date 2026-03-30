import React from "react";
import CartItem from "./CartItem";

const CartItemList = ({ items = [] }) => {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <CartItem key={item._id} item={item} />
      ))}
    </div>
  );
};

export default CartItemList;