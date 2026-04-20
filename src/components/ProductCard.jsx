import React from "react";
import Link from "next/link";

const ProductCard = ({ product, onDelete, onEdit }) => {
  const carouselId = "carousel-" + product.id;

  return (
    <div class="card h-100">

      
      <div id={carouselId} class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          {product.images.map((img, index) => (
            <div key={index} class={index === 0 ? "carousel-item active" : "carousel-item"}>
              <img
                src={img}
                class="d-block w-100"
                alt={product.title}
                style={{ height: "200px", objectFit: "contain", background: "#f8f9fa" }}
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

      {/* Card Info */}
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{product.title}</h5>
        <p class="card-text text-muted" style={{ fontSize: "0.85rem" }}>
          {product.description ? product.description.slice(0, 60) + "..." : ""}
        </p>
        <p class="card-text">
          <strong>Price:</strong> ${product.price}
        </p>
        <p class="card-text">
          <strong>Category:</strong> {product.category}
        </p>
        {product.brand && (
          <p class="card-text">
            <strong>Brand:</strong> {product.brand}
          </p>
        )}

        {/* Buttons */}
        <div class="mt-auto d-flex gap-2">
          <Link href={"/products/" + product.id} class="btn btn-dark btn-sm">
            See More
          </Link>
          <button class="btn btn-secondary btn-sm" onClick={() => onEdit(product)}>
            Edit
          </button>
          <button class="btn btn-danger btn-sm" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
