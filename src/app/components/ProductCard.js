"use client";
import { useRouter } from "next/navigation"; // ✅ 用于页面跳转
import { useCart } from "../context/CartContext";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const router = useRouter();      // ✅ 获取路由实例
  const { addToCart } = useCart(); // ✅ 从全局购物车取函数

  // 点击卡片 → 跳转到详情页
  function goToDetail() {
    router.push(`/products/${product.name}`); // 根据商品名称跳转
  }

  // 点击按钮 → 加入购物车
  function handleAddToCart(e) {
    e.stopPropagation(); // ✅ 阻止事件冒泡，防止点击按钮也触发跳转
    addToCart(product);
  }

  return (
    <div className={styles.card} onClick={goToDetail}>
      <img
        src={product.image}
        alt={product.name}
        className={styles.productImage}
      />
      <h3 className={styles.productName}>{product.name}</h3>
      <p className={styles.productPrice}>价格: ${product.price}</p>
      <button
        className={styles.addButton}
        onClick={handleAddToCart}
      >
        加入购物车
      </button>
    </div>
  );
}