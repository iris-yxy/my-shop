"use client";
import React from "react";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const { cartCount, cartTotal } = useCart();
  const router = useRouter();

  return (
    <header className={styles.header}>
      <h2 className={styles.title}>我的商店</h2>
      <div className={styles.cart}>
        <span>购物车数量: {cartCount}</span>
        <span className={styles.total}>总价: ${cartTotal}</span>
        {/* 点击跳转到购物车详情页 */}
        <button
          className={styles.viewCartButton}
          onClick={() => router.push("/cart")} // ✅ App Router 下正确路径
        >
          查看购物车
        </button>
      </div>
    </header>
  );
}