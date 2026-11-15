

'use client'

import { ProductResponse } from "../ProductCardComponent";
import { ProductCardDetailComponent } from "./ProductCardDetailComponent";
import useSWR from 'swr'

const fetcher = (url:string) => fetch(url).then(res => res.json())

type ProductIdType = {
  productId: number
}

export default function ProductDetailUseSWRComponent({productId}:ProductIdType) {

  console.log(`===> ProductId in Detail: `, productId)
 
  const { data, error, isLoading } = 
  useSWR(`/api/products/${productId}`, fetcher)

  if (error) return <div>failed to load</div>
  if (isLoading) return <div>loading...</div>

  return (
    <ProductCardDetailComponent
    //num={1}
      images={data.images}
      title={data.title}
      description={data.description}
      price={data.price} />
  )
}