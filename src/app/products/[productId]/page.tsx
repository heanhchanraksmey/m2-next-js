import ProductDetailDisplayComponent from "@/components/products/detail/ProductDetailDisplayComponent";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";
import { Suspense } from "react";


const getSingleProduct = (productId: string | number) =>
  fetch(`${process.env.DUMMY_BASE_URL || "https://dummyjson.com"}/products/${productId}`)
    .then((data) => data.json())
    .then((product) => product);

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  const singleProduct = getSingleProduct(productId);

  return (
    <div>
      <Suspense
        fallback={
          <div className="container mx-auto p-12 text-center text-lg text-muted-foreground">
            Loading product details...
          </div>
        }
      >
        <ProductDetailDisplayComponent product={singleProduct} />
        <ProductDetailUseSWRComponent productId={0} />
      </Suspense>
    </div>
  );
}
