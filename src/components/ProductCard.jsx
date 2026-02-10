import React from 'react';
import './ProductCard.css';

// function returns my container with an image, title, and price.
export default function ProductCard({ title, price, imageURL }) {
  return (
    <article className="product-card">
      <img className="product-card__image" src={imageURL} alt={title} loading="lazy" /> 
      <div className="product-card__info">
        <h3 className="product-card__title">{title}</h3>
        <p className="product-card__price">${price}</p>
      </div>
    </article>
  );
}
