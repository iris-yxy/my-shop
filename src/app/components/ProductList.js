"use client";
import React from "react";
import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";

export default function ProductList({ products }) {
  return (
    <div className={styles.list}>
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}