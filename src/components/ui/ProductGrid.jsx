"use client";

import Image from "next/image";

/**
 * ProductCard
 * Pure image-only static showcase card for Walkline category pages.
 * No text, badges, links, or interactive controls — just the product image.
 */
export function ProductCard({ product }) {
  if (!product) return null;

  return (
    <article
      className="bg-[#FAFAFA] rounded-xl sm:rounded-2xl overflow-hidden border border-neutral-200"
      aria-label={product.series || "Walkline Footwear"}
    >
      <div className="relative w-full aspect-square sm:aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={`${product.series} — ${product.category} — Walkline Footwear`}
          fill
          className="object-contain p-3 sm:p-5 select-none"
          sizes="(max-width: 1024px) 50vw, 33vw"
          draggable={false}
        />
      </div>
    </article>
  );
}

/**
 * ProductGrid
 * Responsive image-only showcase grid for Men's and Women's category pages.
 */
export default function ProductGrid({ products = [] }) {
  if (!products.length) return null;

  const containerClasses =
    products.length === 1
      ? "max-w-[500px] mx-auto"
      : products.length === 2
      ? "max-w-[960px] mx-auto grid grid-cols-2 gap-3 sm:gap-8"
      : "max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8";

  return (
    <section
      className="w-full bg-white px-3 sm:px-8 lg:px-12 py-6 sm:py-16"
      aria-label="Product Showcase"
    >
      <div className={containerClasses}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
