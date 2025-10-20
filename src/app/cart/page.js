"use client";
import React from "react";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";
import styles from "./CartPage.module.css"; // 你原来的CSS文件

export default function CartPage() {
  const { cartItems, addToCart, removeFromCart, clearCart, cartTotal } = useCart();
  const router = useRouter();

  // 统计每种商品数量
  const itemMap = {};
  cartItems.forEach(item => {
    if (!itemMap[item.name]) itemMap[item.name] = { ...item, quantity: 0 };
    itemMap[item.name].quantity += 1;
  });
  const uniqueItems = Object.values(itemMap);

  return (
    <div className={styles.cartPage}>
      <h2>购物车</h2>
      {uniqueItems.length === 0 && <p>购物车为空</p>}
      {uniqueItems.map(item => (
        <div key={item.name} className={styles.cartItem}>
          <img src={item.image} alt={item.name} className={styles.cartImage} />
          <div className={styles.itemInfo}>
            <span className={styles.itemName}>{item.name}</span>
            <span className={styles.itemPrice}>价格: ${item.price}</span>
            <span className={styles.itemQuantity}>数量: {item.quantity}</span>
          </div>
          <div className={styles.itemActions}>
            <button
              className={styles.minusBtn}
              onClick={() => removeFromCart(item.name)}
            >
              -1
            </button>
            <button
              className={styles.plusBtn}
              onClick={() => addToCart(item)}
            >
              +1
            </button>
          </div>
        </div>
      ))}
      <h3 className={styles.total}>总价: ${cartTotal}</h3>
      <button onClick={clearCart} className={styles.clearBtn}>清空购物车</button>
      <button onClick={() => router.push("/")} className={styles.backBtn}>返回首页</button>
    </div>
  );
}