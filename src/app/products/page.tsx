import ProductCardListUseHook from "@/components/products/ProductCardListUseHook";
import { Suspense } from "react";

const getAllProducts = () =>
  fetch(`${process.env.DUMMY_BASE_URL || "https://dummyjson.com"}/products`)
    .then((data) => data.json())
    .then((products) => products.products);

export default function Productpage() {
  const productList = getAllProducts();

  return (
    <Suspense
      fallback={
        <div className="container mx-auto p-12 text-center text-lg text-muted-foreground">
          Loading products...
        </div>
      }
    >
      <ProductCardListUseHook product={productList} />
    </Suspense>
  );
}
