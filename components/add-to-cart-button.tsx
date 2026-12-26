"use client";

import { useState } from "react";
import { useCart } from "./cart-provider";

export function AddToCartButton({
  id,
  label = "Add to cart",
}: {
  id: string;
  label?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className="btn-primary"
      onClick={() => {
        add(id);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
    >
      {added ? "Added" : label}
    </button>
  );
}
