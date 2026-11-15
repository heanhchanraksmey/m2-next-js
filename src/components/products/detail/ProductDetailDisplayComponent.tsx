
'use client'

import { use } from "react"
import { ProductResponse } from "../ProductCardComponent"
import { ProductCardDetailComponent } from "./ProductCardDetailComponent";

export default function ProductDetailDisplayComponent({
  product
}: {
  product: Promise<ProductResponse>
}) {

  const { images, title, description, price } = use(product);
  return (
    <ProductCardDetailComponent
      images={images}
      title={title}
      description={description}
      price={price} />
  )
}