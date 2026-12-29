"import products from \"../../data/amazon-products.json\";

type AmazonProduct = {
  asin: string;
  sku: string;
  name: string;
  description: string;
  price: number | null;
  quantity: string;
  status: string;
  fulfillmentChannel: string;
  category: string;
  imageUrl: string;
  images?: string[];
  listingCreated: string;
};

const catalogue = products as AmazonProduct[];
const whatsappNumber = "918535035135";

function orderLink(product: AmazonProduct) {
  const message = [
    "Hello HIPNO-SPARK!",
    "I want details / to order:",
    product.name,
    `ASIN: ${product.asin}`,
    `SKU: ${product.sku}`,
    `Listed price: ${product.price && product.price > 0 ? `₹${product.price}` : "Please confirm"}`,
  ].join("\n");
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function AmazonCataloguePage() {
  return (
    <main className="min-h-screen bg-[#101010] text-white px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 border-b border-[#D4AF37]/30 pb-7">
          <p className="text-sm tracking-[0.28em] text-[#D4AF37]">HIPNO-SPARK</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-5xl">Amazon Product Catalogue</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-300">
            Product names, descriptions, ASINs, SKUs, prices and listing status are sourced from the Amazon catalogue export.
            Only images already present in the website repository are shown.
          </p>
          <p className="mt-4 text-sm text-[#D4AF37]">{catalogue.length} Amazon listings</p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {catalogue.map((product, index) => {
            const images = product.images ?? [];
            return (
              <article key={`${product.asin}-${index}`} className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#191919] shadow-xl">
                {images.length > 0 ? (
                  <div>
                    <a href={images[0]} target="_blank" rel="noreferrer" className="block bg-[#242424]">
                      <img src={images[0]} alt={product.name} className="h-72 w-full object-contain" loading="lazy" />
                    </a>
                    <div className="flex gap-2 overflow-x-auto px-4 py-3">
                      {images.map((src, imageIndex) => (
                        <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={`Open image ${imageIndex + 1} for ${product.name}`} className="shrink-0 rounded-lg border border-white/10">
                          <img src={src} alt={`${product.name} image ${imageIndex + 1}`} className="h-14 w-14 rounded-lg object-cover" loading="lazy" />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex h-72 items-center justify-center bg-[#242424] px-8 text-center text-sm text-neutral-400">
                    No matching uploaded product image found in the website files
                  </div>
                )}

                <div className="p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full border border-[#D4AF37]/40 px-3 py-1 text-[#E8D18A]">{product.status || "Status unavailable"}</span>
                    <span className="text-neutral-400">{images.length} image{images.length === 1 ? "" : "s"}</span>
                  </div>
                  <h2 className="text-lg font-semibold leading-7">{product.name}</h2>
                  <p className="mt-3 line-clamp-5 text-sm leading-6 text-neutral-300">{product.description}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                    <div><dt className="text-neutral-500">ASIN</dt><dd className="mt-1 break-all">{product.asin || "—"}</dd></div>
                    <div><dt className="text-neutral-500">Seller SKU</dt><dd className="mt-1 break-all">{product.sku || "—"}</dd></div>
                    <div><dt className="text-neutral-500">Amazon price</dt><dd className="mt-1 text-base font-semibold text-[#E8D18A]">{product.price && product.price > 0 ? `₹${product.price}` : "Not available"}</dd></div>
                    <div><dt className="text-neutral-500">Quantity</dt><dd className="mt-1">{product.quantity || "—"}</dd></div>
                  </dl>
                  <a href={orderLink(product)} target="_blank" rel="noreferrer" className="mt-5 block rounded-full bg-[#D4AF37] px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-[#F0D77A]">
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
