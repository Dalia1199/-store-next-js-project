import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import ProductForm from "@/components/ProductForm";

const API = "http://localhost:4000/products";

const ProductsComponent = ({ initialProducts }) => {
  const [products, setProducts] = useState(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [filterBrand, setFilterBrand] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const brands = [...new Set(products.map((p) => p.brand).filter((b) => b))];
  const categories = [...new Set(products.map((p) => p.category).filter((c) => c))];

  const filteredProducts = products.filter((p) => {
    if (filterBrand && p.brand !== filterBrand) return false;
    if (filterCategory && p.category !== filterCategory) return false;
    return true;
  });

  const handleCreate = async (data) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const newProduct = await res.json();
    setProducts([newProduct, ...products]);
    setShowForm(false);
  };

  const handleUpdate = async (data) => {
    const res = await fetch(API + "/" + editData.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...editData, ...data }),
    });
    const updated = await res.json();
    setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
    setEditData(null);
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this product?");
    if (!confirm) return;
    await fetch(API + "/" + id, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (product) => {
    setEditData(product);
    setShowForm(false);
    window.scrollTo(0, 0);
  };

  return (
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h2>Products</h2>
        <button class="btn btn-dark" onClick={() => { setShowForm(!showForm); setEditData(null); }}>
          {showForm ? "Cancel" : "Add Product"}
        </button>
      </div>

      {showForm && (
        <ProductForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editData && (
        <ProductForm
          editData={editData}
          onSubmit={handleUpdate}
          onCancel={() => setEditData(null)}
        />
      )}

      <div class="bg-light border rounded p-3 mb-4">
        <h6>Filter Products</h6>
        <div class="row g-2">
          <div class="col-md-4">
            <select
              class="form-select"
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div class="col-md-4">
            <select
              class="form-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div class="col-md-4">
            <button
              class="btn btn-outline-secondary w-100"
              onClick={() => { setFilterBrand(""); setFilterCategory(""); }}
            >
              Clear
            </button>
          </div>
        </div>
        <small class="text-muted">Showing {filteredProducts.length} of {products.length} products</small>
      </div>

      <div class="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
        {filteredProducts.map((product) => (
          <div class="col" key={product.id}>
            <ProductCard
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p class="text-center text-muted mt-4">No products found.</p>
      )}
    </div>
  );
};

export default ProductsComponent;
