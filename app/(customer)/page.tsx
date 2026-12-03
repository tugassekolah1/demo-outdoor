/**
 * Homepage — Landfield Outdoor Pekuncen (redesain majalah outdoor).
 *
 * Server Component: mengambil kategori, produk unggulan, dan daftar produk
 * untuk strip foto hero dari database. Komposisi tiap section sengaja
 * berbeda (RHYTHM 3): hero tipografi, kategori daftar indeks, produk grid
 * kartu, keunggulan baris ledger, cara sewa pita gelap, testimoni kutipan.
 */

import Link from "next/link";

import { getCategories, getFeaturedProducts, getProducts } from "@/lib/catalog";

import ProductCard from "@/components/customer/ProductCard";

import CategoryIcon from "@/components/customer/CategoryIcon";

import { formatRupiah } from "@/lib/utils";

export default async function HomePage() {
  const [categories, featured, allProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(4),
    getProducts(),
  ]);

  // Strip foto hero: lima foto produk asli yang berbeda. Dua produk matras
  // memakai foto yang sama, jadi foto yang sudah muncul tidak diulang.
  const seenImages = new Set<string>();
  const stripPhotos = allProducts.filter((p) => {
    if (!p.image || seenImages.has(p.image)) return false;
    seenImages.add(p.image);
    return true;
  }).slice(0, 5);

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. HERO: tipografi besar, strip foto produk asli, paket hemat */}
      <section className="contour-bg relative border-b border-border-subtle bg-background pt-12 pb-14 sm:pt-20 sm:pb-16 overflow-hidden">
        <div className="mx-auto flex max-w-6xl flex-col px-4 sm:px-6">
          <div className="hero-fade">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              <span aria-hidden="true" className="h-px w-10 bg-brand-accent" />
              Rental peralatan gunung dan camping
            </p>

            <h1 className="font-display mt-5 max-w-5xl text-5xl leading-[1.04] text-foreground sm:text-7xl">
              Naik gunung tanpa{" "}
              <em className="text-brand-accent">beban beli</em> alatnya.
            </h1>

            <p className="mt-5 max-w-3xl text-base text-foreground-muted sm:text-lg leading-relaxed">
              Sewa tenda, carrier, sleeping bag, dan perlengkapan mendaki
              pilihan dari Landfield. Semua unit terawat, bersih, wangi, dan siap
              pakai untuk menemani petualanganmu sampai ke puncak.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-primary-dark hover:shadow-md"
              >
                <span>Jelajahi Katalog</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>

              <Link
                href="#cara-sewa"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-brand-primary hover:bg-surface-alt"
              >
                Cara Sewa
              </Link>
            </div>
          </div>

          {/* Catatan angka: konten yang sudah ada di situs, dipertahankan. Di HP strip foto naik ke atas (order-2) supaya kelihatan dekat atas; stats turun ke bawahnya. */}
          <dl className="order-3 mt-8 grid grid-cols-3 divide-x divide-border-subtle border-y border-border-subtle py-5 sm:order-2 sm:mt-12">
            <div className="pr-4">
              <dt className="sr-only">Unit bersih dan dicek</dt>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-brand-primary">
                100%
              </dd>
              <dd className="text-xs text-foreground-muted mt-0.5">
                Unit Bersih dan Dicek
              </dd>
            </div>
            <div className="px-4">
              <dt className="sr-only">Pendaki terbantu</dt>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-brand-primary">
                1.200+
              </dd>
              <dd className="text-xs text-foreground-muted mt-0.5">
                Pendaki Terbantu
              </dd>
            </div>
            <div className="pl-4">
              <dt className="sr-only">Rating kepuasan</dt>
              <dd className="font-display text-2xl sm:text-3xl font-bold text-brand-accent">
                ★ 4.9
              </dd>
              <dd className="text-xs text-foreground-muted mt-0.5">
                Rating Kepuasan
              </dd>
            </div>
          </dl>

          {/* Strip foto: lima foto produk asli. Di HP jadi baris scroll horizontal dengan kartu seragam (tidak ada lagi satu kartu yang gede sendiri); di desktop tetap grid majalah 12 kolom. */}
          {stripPhotos.length > 0 && (
            <div className="order-2 -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:order-3 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-12 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
              {stripPhotos.map((product, i) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className={`group block w-[44%] shrink-0 snap-start sm:w-auto ${
                    i === 0
                      ? "col-span-2 sm:col-span-5"
                      : i === 1
                        ? "sm:col-span-3"
                        : i === 2
                          ? "sm:col-span-4"
                          : i === 3
                            ? "sm:col-span-7"
                            : "sm:col-span-5"
                  }`}
                >
                  <figure>
                    <span className="block aspect-square w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-alt sm:aspect-auto sm:h-52 lg:h-60">
                      <img
                        src={product.image ?? ""}
                        alt={product.name}
                        fetchPriority={i === 0 ? "high" : undefined}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </span>
                    <figcaption className="mt-2 flex min-h-10 items-baseline justify-between gap-2">
                      <span className="font-display min-w-0 text-sm font-bold leading-tight text-foreground line-clamp-2 group-hover:text-brand-primary transition-colors">
                        {product.name}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-brand-primary">
                        {formatRupiah(product.pricePerDay)}/hari
                      </span>
                    </figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          )}

          {/* Paket hemat: satu baris ledger, bukan kartu mengambang. */}
          <div className="order-4 mt-10 grid gap-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-7">
            <div className="sm:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                Paket hemat
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-foreground">
                Paket Muncak Hemat (4 Orang)
              </h2>
            </div>
            <div className="sm:col-span-4">
              <p className="text-sm text-foreground-muted leading-relaxed">
                1x Tenda Dome 4P + 4x Matras + 1x Kompor Set. Kondisi fisik:
                sudah dicuci dan wangi.
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:flex-col sm:items-end sm:justify-center">
              <p className="font-display text-2xl font-bold text-brand-primary">
                {formatRupiah(65000)}
                <span className="text-sm font-semibold text-foreground-muted">/hari</span>
              </p>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-accent-dark"
              >
                Sewa Paket di Katalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KATEGORI: daftar indeks ala daftar isi majalah. */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
              Jelajahi kategori
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Pilihan Peralatan Outdoor
            </h2>
          </div>
          <p className="text-sm text-foreground-muted sm:max-w-xs sm:text-right">
            Pilih kategori untuk menemukan tenda, carrier, atau perlengkapan
            masak sesuai kebutuhan pendakianmu.
          </p>
        </div>

        <ul className="mt-8 border-t border-border-subtle">
          {categories.map((cat, i) => (
            <li key={cat.id} className="border-b border-border-subtle">
              <Link
                href={`/catalog?category=${cat.slug}`}
                className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
              >
                <span className="font-display text-lg font-bold text-brand-accent/80 w-8 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-brand-primary transition-colors group-hover:bg-brand-primary-tint">
                  <CategoryIcon
                    categorySlug={cat.slug}
                    className="h-7 w-7"
                  />
                </span>
                <span className="font-display flex-1 text-xl font-bold text-foreground transition-colors group-hover:text-brand-primary sm:text-2xl">
                  {cat.name}
                </span>
                <span className="text-xs font-semibold text-foreground-muted">
                  {cat._count.products} pilihan
                </span>
                <svg className="h-5 w-5 shrink-0 text-brand-primary transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. PRODUK UNGGULAN */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
                Siap dipakai
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Paling Siap Disewa
              </h2>
            </div>

            <Link
              href="/catalog"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-primary-dark transition-colors"
            >
              <span>Lihat semua produk</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 4. KEUNGGULAN LANDFIELD: baris ledger bernomor. */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
              Kenapa memilih Landfield?
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Standar Kualitas dan Kenyamanan Sewa
            </h2>
            <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
              Kami memastikan setiap petualanganmu aman dan nyaman dengan unit
              yang selalu prima.
            </p>
          </div>

          <ul className="lg:col-span-8 border-t border-border-subtle">
            <li className="flex gap-5 border-b border-border-subtle py-5">
              <span className="font-display text-2xl font-bold text-brand-accent/80">01</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Bersih dan Higienis
                </h3>
                <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                  Tenda dan sleeping bag dicuci serta dijemur bersih setelah
                  setiap pemakaian. Bebas bau apek.
                </p>
              </div>
            </li>
            <li className="flex gap-5 border-b border-border-subtle py-5">
              <span className="font-display text-2xl font-bold text-brand-accent/80">02</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Harga Transparan
                </h3>
                <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                  Perhitungan tarif harian jelas sejak awal. Tanpa biaya
                  tersembunyi saat pengambilan alat.
                </p>
              </div>
            </li>
            <li className="flex gap-5 border-b border-border-subtle py-5">
              <span className="font-display text-2xl font-bold text-brand-accent/80">03</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Booking Cepat dan Mudah
                </h3>
                <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                  Cukup pilih alat, tentukan tanggal, lalu konfirmasi langsung
                  dengan admin lewat WhatsApp.
                </p>
              </div>
            </li>
            <li className="flex gap-5 border-b border-border-subtle py-5">
              <span className="font-display text-2xl font-bold text-brand-accent/80">04</span>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  Pengecekan Fisik Bersama
                </h3>
                <p className="mt-1 text-sm text-foreground-muted leading-relaxed">
                  Semua resleting, pasak, dan frame dicek bersama sebelum
                  serah terima untuk memastikan fungsi optimal.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* 5. CARA SEWA: pita gelap, daftar vertikal bernomor. */}
      <section id="cara-sewa" className="bg-brand-primary-dark py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
                <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
                Alur mudah
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl text-white">
                Cara Sewa di Landfield Outdoor
              </h2>
              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                3 langkah praktis mulai dari memilih peralatan hingga siap
                berangkat ke gunung.
              </p>
              <Link
                href="/catalog"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-accent px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-accent-dark"
              >
                Mulai Sewa Sekarang
              </Link>
            </div>

            <ol className="lg:col-span-7">
              <li className="flex gap-5 border-t border-white/15 py-6 first:border-t-0 first:pt-0">
                <span className="font-display text-4xl font-bold text-brand-accent">1</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Pilih Peralatan
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                    Buka katalog, periksa ketersediaan stok, lalu masukkan
                    peralatan yang kamu butuhkan ke dalam keranjang.
                  </p>
                </div>
              </li>
              <li className="flex gap-5 border-t border-white/15 py-6">
                <span className="font-display text-4xl font-bold text-brand-accent">2</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Isi Detail dan Tanggal
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                    Tentukan tanggal mulai dan selesai sewa. Sistem akan
                    otomatis menghitung total harga secara transparan.
                  </p>
                </div>
              </li>
              <li className="flex gap-5 border-t border-white/15 py-6">
                <span className="font-display text-4xl font-bold text-brand-accent">3</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Konfirmasi WhatsApp
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70 leading-relaxed">
                    Klik tombol WhatsApp untuk mengirim detail booking. Tim
                    Landfield akan mengonfirmasi jadwal serah terima.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONI: satu kutipan besar, dua kutipan kecil. */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-6">
        <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
          <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
          Cerita petualang
          <span aria-hidden="true" className="h-px w-8 bg-brand-accent" />
        </p>
        <h2 className="font-display mt-2 text-center text-3xl font-bold text-foreground sm:text-4xl">
          Kata Mereka yang Sudah Muncak
        </h2>

        <figure className="mx-auto mt-10 max-w-3xl text-center">
          <blockquote className="font-display text-2xl leading-snug font-medium text-foreground sm:text-3xl">
            &ldquo;Tendanya benar-benar bersih dan frame-nya kokoh. Hujan di
            Pos 3 Prau tetap aman tanpa bocor sama sekali.&rdquo;
          </blockquote>
          <figcaption className="mt-5 flex items-center justify-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary text-sm font-bold">
              R
            </span>
            <span className="text-left">
              <span className="block text-sm font-bold text-foreground">Rian Pratama</span>
              <span className="block text-xs text-foreground-muted">Muncak ke Gn. Prau</span>
            </span>
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-6 border-t border-border-subtle pt-10 sm:grid-cols-2">
          <figure>
            <blockquote className="text-base text-foreground-muted leading-relaxed">
              &ldquo;Carrier Eiger 60L-nya wangi dan busa pundaknya masih
              tebal. Bawa beban 15kg di Merbabu tetap nyaman.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold">
                D
              </span>
              <span>
                <span className="block text-xs font-bold text-foreground">Dimas Satria</span>
                <span className="block text-[11px] text-foreground-muted">Muncak ke Gn. Merbabu</span>
              </span>
            </figcaption>
          </figure>

          <figure>
            <blockquote className="text-base text-foreground-muted leading-relaxed">
              &ldquo;Alur booking lewat WA cepat banget direspons. Pas ambil
              barang dicek bareng jadi yakin barangnya lengkap.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold">
                A
              </span>
              <span>
                <span className="block text-xs font-bold text-foreground">Anisa Rahma</span>
                <span className="block text-[11px] text-foreground-muted">Pendakian Gn. Gede</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}

