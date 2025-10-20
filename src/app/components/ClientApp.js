"use client";
import React, { useState } from "react";
import SearchBar from "./SearchBar";
import ProductList from "./ProductList";
import styles from "./PageNavigation.module.css";

export default function ClientApp({ initialProducts }) {
  const [products] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [category, setCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // 过滤
  const filteredProducts = products.filter((p) => {
    const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = category ? p.category === category : true;
    const matchMin = minPrice ? p.price >= parseFloat(minPrice) : true;
    const matchMax = maxPrice ? p.price <= parseFloat(maxPrice) : true;
    return matchName && matchCategory && matchMin && matchMax;
  });

  // 分页
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        category={category}
        setCategory={setCategory}
        onSearch={() => setCurrentPage(1)}
      />
      <ProductList products={currentProducts} />

      {/* 分页 */}
      <div className={styles.pagination}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          上一页
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? styles.active : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          下一页
        </button>
      </div>
    </div>
  );
}