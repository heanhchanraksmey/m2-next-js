'use client'

import { use } from "react";
import { ProductCardComponent, ProductResponse } from "./ProductCardComponent";
import Link from "next/link";


export default function ProductCardListUseHook({
    product
}:{
    product: Promise<ProductResponse[]>
}) {
  
const products = use(product);

  return (
    <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-8 gap-8 mx-auto">
      {products.map((product) => (
        <Link href={`/products/${product.id}`}
      key={product.id} >
        <ProductCardComponent
          images={product.images}
          title={product.title}
          description={product.description}
          price={product.price}
        />
        </Link>
      ))}
    </section>
  );
}

//use hook (logic will work on server component , and it will return props as promisse in client component)

