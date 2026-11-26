import axios from "axios";
import Navbar from "../Components/Navbar";

import { useEffect, useState } from "react";

function ProductsPage() {
  const [products, setProducts] = useState([]);

useEffect(() => {
  axios
    .get("https://dummyjson.com/products")
    .then((response) => {
      console.log(response.data);
      setProducts(response.data.products);
    })

}, []);

  return (
    <>
   

      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-8">Our Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-contain mb-4"
              />

              <h2 className="font-bold text-lg mb-2">{product.title}</h2>
              <p className="text-blue-600 font-bold text-xl">
                price: ${product.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductsPage;


