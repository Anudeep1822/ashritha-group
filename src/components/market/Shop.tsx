"use client";

import { useState } from "react";
import { Stepper } from "@/components/cart/Stepper";
import { DEPARTMENTS, PRODUCTS } from "@/data/supermarket";
import { inr } from "@/lib/format";

const ALL = "All";
const FILTERS = [ALL, ...DEPARTMENTS.map((department) => department.name)];

/** Product shelves with a department filter. Items go into the demo cart. */
export function Shop() {
  const [filter, setFilter] = useState(ALL);
  const products = PRODUCTS.filter((product) => filter === ALL || product.department === filter);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Filter products">
        {FILTERS.map((name) => (
          <button key={name} type="button" role="tab" aria-selected={name === filter} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="prods">
        {products.map((product) => (
          <div className="card prod" key={product.id}>
            <div className="ph" aria-hidden="true">
              {product.name[0]}
            </div>
            <b>{product.name}</b>
            <small>
              {product.department} · {product.unit}
            </small>
            <div className="pr">
              <b className="num">{inr(product.price)}</b>
              <Stepper product={product} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
