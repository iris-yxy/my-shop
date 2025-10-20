// /src/app/products/[name]/page.js
"use client";
import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";
import styles from "./ProductDetail.module.css";

export default function ProductDetail({ params }) {
  const resolvedParams = React.use(params);
  const { name } = resolvedParams;

  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        if (!Array.isArray(data.products)) throw new Error("API 数据格式错误");

        const decodedName = decodeURIComponent(name);
        const found = data.products.find(
          (p) => p.name.toLowerCase() === decodedName.toLowerCase()
        );

        if (!found) throw new Error("商品不存在");

        // 确保 description 存在，如果没有，填入默认文本
        if (!found.description) found.description = "暂无商品描述。";

        setProduct(found);
      } catch (err) {
        console.error("加载商品失败:", err);
        setError(err.message);
      }
    }

    loadProduct();
  }, [name]);

  if (error) return <p className={styles.error}>加载商品失败: {error}</p>;
  if (!product) return <p className={styles.loading}>加载中...</p>;

  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.name} className={styles.image} />
      </div>
      <div className={styles.info}>
        <h2 className={styles.name}>{product.name}</h2>
        <p className={styles.price}>
          价格: <span className={styles.priceValue}>${product.price}</span>
        </p>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.actions}>
          <button
            className={styles.addButton}
            onClick={() => addToCart(product)}
          >
            加入购物车
          </button>
          <button
            className={styles.backButton}
            onClick={() => router.push("/")}
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
}