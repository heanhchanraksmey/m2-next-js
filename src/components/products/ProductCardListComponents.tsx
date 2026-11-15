"use client";

import { useEffect, useState } from "react";
import { ProductCardComponent } from "./ProductCardComponent";

interface ProductItem {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: number;
}

export default function ProductCardListComponents() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const baseUrl =
          process.env.NEXT_PUBLIC_DUMMY_BASE_URL?.trim() || "https://dummyjson.com";
        const response = await fetch(`/api/products`);
        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        setProducts(data.products || []);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "An unexpected error occurred";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-12 text-center text-lg text-muted-foreground">
        Loading products from DummyJSON API...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-12 text-center text-red-500">
        <p className="font-semibold">Error loading products:</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-8 gap-8 mx-auto">
      {products.map((product) => (
        <ProductCardComponent
          key={product.id}
          images={product.images}
          title={product.title}
          description={product.description}
          price={product.price}
        />
      ))}
    </section>
  );
}

//There are 3 dependencies of useEffect hook
// 1. empty dependencies
// 2. array dependencies []:mount once but use forever
// 3. array list dependencies : [id], [uuid]