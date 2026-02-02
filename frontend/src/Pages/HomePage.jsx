import React, { useState, useEffect } from "react";
import Nav from "../Components/Nav.jsx";
import ProductList from "../Components/ProductList";
import { useImageStore } from "../Stores/useImageStore.js";
export default function HomePage() {
  const {loading, getImages, images } = useImageStore();
useEffect(() => {
  getImages();
}, [getImages]);

  return (
    <section className="container mx-auto p-4 flex flex-col items-center">
      <Nav />
       <ProductList images={images} />
    </section>
  );
}
