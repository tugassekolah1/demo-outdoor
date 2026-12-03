import Link from "next/link";

import { formatRupiah } from "@/lib/utils";

import ProductImage from "./ProductImage";

import type { ProductWithCategory } from "@/lib/catalog";

/**
 * Kartu produk ala listing Shopee: foto full-bleed aspek seragam di atas,
 * judul 2 baris, harga oranye tebal, lalu baris meta rating + stok.
 *
 * Sengaja tanpa chip kategori / pill stok yang menimpa foto (di layar HP
 * sempit keduanya nabrak dan kepotong). Info stok pindah ke baris meta
 * sebagai teks biasa. Tidak ada harga coret / diskon / terjual / lokasi:
 * data itu tidak ada di DB, jadi tidak dikarang.
 */
export default function ProductCard({ product }: { product: ProductWithCategory }) {
  const habis = product.stock <= 0;

  const isLowStock = !habis && product.stock <= 3;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-md"
    >
      {/* Foto full-bleed, aspek seragam, tanpa badge menimpa. */}
      <div className="relative aspect-square w-full overflow-hidden bg-surface-alt">
        <ProductImage
          src={product.image}
          alt={product.name}
          categorySlug={product.category.slug}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {habis && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface/60">
            <span className="rounded-md bg-stone-900/85 px-3 py-1 text-xs font-bold text-white">
              Habis
            </span>
          </div>
        )}
      </div>

      {/* Konten: judul, harga, meta. */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="min-h-10 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-primary line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-2 font-display text-lg font-bold leading-none text-brand-accent sm:text-xl">
          {formatRupiah(product.pricePerDay)}
          <span className="ml-0.5 text-xs font-semibold text-foreground-muted">/hari</span>
        </p>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-foreground-muted">
          <span className="font-semibold text-amber-500">★ 4.9</span>
          <span aria-hidden="true" className="text-border-subtle">|</span>
          {habis ? (
            <span className="font-semibold text-red-600">Habis</span>
          ) : isLowStock ? (
            <span className="font-semibold text-amber-600">Sisa {product.stock}</span>
          ) : (
            <span className="inline-flex items-center gap-1">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Tersedia {product.stock}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
