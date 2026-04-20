import React from "react";
import Link from "next/link";

const HomeComponent = () => {
  return (
    <div class="text-center mt-5">
      <h1>Welcome to our  Store</h1>
      <p class="text-muted">show all products</p>
      <Link href="/products" class="btn btn-dark mt-3">
        Go to Products
      </Link>
    </div>
  );
};

export default HomeComponent;
