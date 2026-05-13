const Products = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",

    price: 9.99,
    brand: "Essence",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    description:
      "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    price: 19.99,
    brand: "Glamour Beauty",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
  },
  {
    id: 3,
    title: "Powder Canister",
    description:
      "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
    price: 14.99,
    brand: "Velvet Touch",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
  },
  {
    id: 4,
    title: "Red Lipstick",
    description:
      "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
    price: 12.99,
    brand: "Chic Cosmetics",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
  },
  {
    id: 5,
    title: "Red Nail Polish",
    description:
      "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
    price: 8.99,
    brand: "Nail Couture",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp",
  },
  {
    id: 6,
    title: "Calvin Klein CK One",
    description:
      "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
    price: 49.99,
    brand: "Calvin Klein",
    image:
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
  },
];

import React, { useContext } from "react";
import { CreateContextObj } from "./Context";
import { useNavigate } from "react-router";
import type { ProductType } from "../types/ProductType";
function Product() {
  const { addToCart } = useContext(CreateContextObj);//destructuring
  const navigate = useNavigate();

  function navigateProduct(prod: ProductType) {
    navigate("/ProductComp", { state: prod });
  }
  // console.log(cart)
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 mt-5">
      {Products.map((product) => (
        <div className="card text-center h-100" key={product.id}>
          <img src={product.thumbnail} className="W-100" />
          <div className="card-body">
            <p className="lead text-primary"> Title : {product.title}</p>
            <p>Price : {product.price}</p>
            <p className="text-info fs-5">{product.brand}</p>
            <p>{product.description}</p>
          </div>
          <div>
            <button
              className="btn btn-primary m-2"
              onClick={() => navigateProduct(product)}
            >
             
              View Detail
            </button>
          </div>
          <div>
            <button
              className="btn btn-primary m-2"
              onClick={() => addToCart(product)}
            >
              Add Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Product;

















