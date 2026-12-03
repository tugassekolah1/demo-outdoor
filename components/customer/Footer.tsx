import Link from "next/link";

/**
 * Footer untuk customer (redesain majalah outdoor).
 *
 * Bukan empat kolom template: blok merek mendapat ruang paling besar di
 * atas, lalu tiga kelompok tautan (navigasi, kategori, layanan) di bawahnya.
 */

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-brand-primary-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Brand: blok paling besar */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-4xl font-bold tracking-tight text-white">
              Landfield<span className="text-brand-accent">.</span>
            </p>

            <p className="mt-2 max-w-md text-sm text-white/70 leading-relaxed">
              Rental peralatan mendaki dan camping terpercaya. Siap temani
              petualanganmu dengan alat terawat, higienis, dan harga ramah kantong.
            </p>
          </div>

          <p className="flex items-center gap-2 text-xs font-semibold text-white/90">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
            Unit Bersih dan Siap Muncak
          </p>
        </div>

        {/* Link groups */}
        <div className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-3">
          {/* Navigasi Cepat */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Navigasi
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>

              <li>
                <Link href="/catalog" className="transition-colors hover:text-white">
                  Katalog Semua Produk
                </Link>
              </li>

              <li>
                <Link href="/cart" className="transition-colors hover:text-white">
                  Keranjang Sewa
                </Link>
              </li>

              <li>
                <Link href="/#cara-sewa" className="transition-colors hover:text-white">
                  Panduan Cara Sewa
                </Link>
              </li>
            </ul>
          </div>

          {/* Kategori Populer */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Kategori Alat
            </h4>

            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <Link href="/catalog?category=tenda" className="transition-colors hover:text-white">
                  Tenda Dome dan Ultralight
                </Link>
              </li>

              <li>
                <Link href="/catalog?category=carrier" className="transition-colors hover:text-white">
                  Carrier 60L - 80L
                </Link>
              </li>

              <li>
                <Link href="/catalog?category=sleeping-bag" className="transition-colors hover:text-white">
                  Sleeping Bag Polar
                </Link>
              </li>

              <li>
                <Link href="/catalog?category=matras" className="transition-colors hover:text-white">
                  Matras Lipat dan Angin
                </Link>
              </li>

              <li>
                <Link href="/catalog?category=kompor-portable" className="transition-colors hover:text-white">
                  Kompor dan Cooking Set
                </Link>
              </li>
            </ul>
          </div>

          {/* Jam Operasional & Layanan */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent">
              Basecamp dan Layanan
            </h4>

            <div className="mt-3 space-y-2 text-sm text-white/70">
              <p>
                <strong className="text-white">Jam Operasional:</strong>
                <br />
                Senin – Minggu: 08.00 – 21.00 WIB
              </p>

              <p>
                <strong className="text-white">Pengambilan Alat:</strong>
                <br />
                Ambil di Basecamp atau koordinasi pengiriman instan.
              </p>

              <p className="text-xs text-white/50 pt-1">
                Booking dikonfirmasi langsung oleh admin melalui WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Landfield Outdoor Pekuncen. Solusi cerdas sewa alat gunung.</p>

          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-white/80 transition-colors">
              Area Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
