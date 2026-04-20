import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

const ProductDetails = ({ product }) => {
  const router = useRouter();

  if (router.isFallback) {
    return <p>Loading...</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  const carouselId = "carousel-detail-" + product.id;

  return (
    <div>
      <Link href="/products" class="btn btn-outline-dark btn-sm mb-3">
        Back to Products
      </Link>

      <div class="row">
        {/* Carousel */}
        <div class="col-md-5">
          <div id={carouselId} class="carousel slide border" data-bs-ride="carousel">
            <div class="carousel-inner">
              {product.images.map((img, index) => (
                <div key={index} class={index === 0 ? "carousel-item active" : "carousel-item"}>
                  <img
                    src={img}
                    class="d-block w-100"
                    alt={product.title}
                    style={{ height: "300px", objectFit: "contain", background: "#f8f9fa" }}
                  />
                </div>
              ))}
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target={"#" + carouselId} data-bs-slide="prev">
              <span class="carousel-control-prev-icon"></span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target={"#" + carouselId} data-bs-slide="next">
              <span class="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div class="col-md-7">
          <h2>{product.title}</h2>
          <p class="text-muted">{product.description}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Rating:</strong> {product.rating} / 5</p>
          <p><strong>Stock:</strong> {product.stock}</p>

          {/* Reviews */}
          {product.reviews && product.reviews.length > 0 && (
            <div class="mt-4">
              <h5>Reviews</h5>
              {product.reviews.map((review, index) => (
                <div key={index} class="border rounded p-2 mb-2 bg-light">
                  <strong>{review.reviewerName}</strong> — {review.rating}/5
                  <p class="mb-0 text-muted">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

export async function getStaticPaths() {
  const res = await fetch("https://dummyjson.com/products?limit=100");
  const data = await res.json();
  const paths = data.products.map((p) => ({
    params: { id: String(p.id) },
  }));
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const res = await fetch("https://dummyjson.com/products/" + params.id);
  if (!res.ok) {
    return { notFound: true };
  }
  const product = await res.json();
  return {
    props: { product },
  };
}
