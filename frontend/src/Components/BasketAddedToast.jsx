import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../Context/shop-context";
import FoodCardIllustration from "./FoodCardIllustration";
import "./BasketAddedToast.css";

export default function BasketAddedToast() {
  const { basketToast, clearBasketToast } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!basketToast) return undefined;
    const timer = window.setTimeout(clearBasketToast, 4500);
    return () => window.clearTimeout(timer);
  }, [basketToast, clearBasketToast]);

  if (!basketToast) return null;
  const { quantity = 1, name, price } = basketToast;
  const count = Number(quantity) || 1;
  const amount = Number(price);
  const priceText = price !== null && price !== undefined && Number.isFinite(amount)
    ? ` · £${amount.toFixed(2)}` : "";
  const isMulti = name === "selected dishes";

  return <aside className="pk-added-toast" role="status" aria-live="polite" aria-label="Added to basket">
    <div className="pk-added-toast-art" aria-hidden="true">
      {isMulti ? <span className="pk-added-toast-multi">🍽️</span> : <FoodCardIllustration name={name} />}
    </div>
    <div className="pk-added-toast-copy">
      <span className="pk-added-toast-kicker">Added to basket</span>
      <strong>{isMulti ? `${count} dishes` : name}</strong>
      <span className="pk-added-toast-meta">{count} {count === 1 ? "item" : "items"}{priceText}</span>
    </div>
    <button className="pk-added-toast-view" type="button" onClick={() => { clearBasketToast(); navigate("/basket"); }}>
      View basket <span aria-hidden="true">›</span>
    </button>
    <button className="pk-added-toast-close" type="button" aria-label="Dismiss notification" onClick={clearBasketToast}>×</button>
  </aside>;
}
