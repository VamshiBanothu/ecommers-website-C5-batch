import React, { useState } from "react";
import productsData from "./data/products";
import ProductCard from "./ProductCard";
import FilterBar from "./FilterBar";

const uniqueCategories = ["All", ...new Set(productsData.map(p => p.category))];

function ProductCatalog({ cart, setCart, wishlist, setWishlist }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = productsData.filter(p => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesSearch = [p.name, p.description].join(" ").toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="catalog">
      <FilterBar
        categories={uniqueCategories}
        currentCategory={category}
        onCategory={setCategory}
        search={search}
        onSearch={setSearch}
      />
      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            cart={cart}
            setCart={setCart}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        ))}
        {filteredProducts.length === 0 && (
          <p className="no-products">No products found</p>
        )}
      </div>
    </section>
  );
}

export default ProductCatalog;
