"use client";
import React from "react";
import styles from "./SearchBar.module.css";

export default function SearchBar({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  onSearch,
}) {
  return (
    <div className={styles.container}>
      <div className={styles.leftGroup}>
        <select
          className={styles.select}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">所有类别</option>
          <option value="手机">手机</option>
          <option value="电脑">电脑</option>
          <option value="配件">配件</option>
        </select>

        <input
          type="number"
          className={styles.input}
          placeholder="最低价"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          className={styles.input}
          placeholder="最高价"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <input
        type="text"
        className={styles.searchInput}
        placeholder="请输入关键字"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch();
        }}
      />
    </div>
  );
}