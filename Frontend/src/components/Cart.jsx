// src/components/Cart.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCartItems, deleteCartItem } from "../store/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems, isLoading } = useSelector((s) => s.cart);

  useEffect(() => {
    dispatch(getCartItems());
  }, [dispatch]);

  const items = Array.isArray(cartItems) ? cartItems : [];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-heading-color">My Cart</h1>

      {isLoading ? (
        <p className="mt-4 text-body-text-color">Loading…</p>
      ) : items.length === 0 ? (
        <p className="mt-4 text-body-text-color">Your cart is empty.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((it) => (
            <li
              key={it?._id}
              className="rounded-xl border border-border-info-color bg-theme-bg-light p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-heading-color font-semibold">{it?.name || "—"}</p>
                <p className="text-body-text-color text-sm">{it?.category?.name || "—"}</p>
              </div>
              <button
                className="px-3 py-2 rounded-lg border border-color-danger text-color-danger hover:bg-color-danger hover:text-white transition"
                onClick={() => dispatch(deleteCartItem(it?._id))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
