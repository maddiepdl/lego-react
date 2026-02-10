import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

const PRODUCTS = [
  {
    id: 'p1',
    title: 'Surface Laptop',
    price: '1299',
    imageURL:
      'https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/MSFT-Surface-Laptop-6-Sneak-Curosel-Pivot-2-eea?scl=1',
  },
  {
    id: 'p2',
    title: 'iPhone Air',
    price: '899',
    imageURL:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-air-finish-unselect-gallery-4-202509_FMT_WHH?wid=1280&hei=492&fmt=p-jpg&qlt=80&.v=NUpaQVl1bitSNmJWZUdKdi9QZHhsR3J2UHBBV3orM3VMYVQ4cFJXZmQxV1l6WjAweml3a0tRYXJhZVkxVCtTZjFRUjVZcnNucDN6ME84Sk5KdjNoWnBRcmhuV0xiN2owaDd6ZUdJRlYrRS9uSEh2Syttbk9SOXhyZ0U3ZUl3RVRhOW1LWUszWi96Y0VZcTVUeUdSSkZB&traceId=1',
  },
  {
    id: 'p3',
    title: 'Magic Keyboard',
    price: '149',
    imageURL:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MXCL3?wid=4000&hei=4000&fmt=jpeg&qlt=90&.v=1728939673942',
  },
];

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Product Gallery</h1>
      </header>

      <main className="app__gallery">
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            imageURL={product.imageURL}
          />
        ))}
      </main>
    </div>
  );
}
