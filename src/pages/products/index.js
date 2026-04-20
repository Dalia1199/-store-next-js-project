import React from "react";
import ProductsComponent from "@/components/ProductsComponent";

const ProductsPage = ({ products }) => {
  return (
    <div>
      <ProductsComponent initialProducts={products} />
    </div>
  );
};

export default ProductsPage;

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/products?limit=100");
  const data = await res.json();
  return {
    props: {
      products: data.products,
    },
  };
}
