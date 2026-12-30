import products from "../../data/amazon-products.json";
import PromotionOrder from "../../components/PromotionOrder";

type AmazonProduct = {
  asin: string;
  sku: string;
  name: string;
  description: string;
  price: number | null;
  capacityMl?: number;
  mrp?: number;
  businessMrp?: number;
  businessPrice?: number;
  promotionPercent?: number;
  variationParentAsin?: string;
  quantity: string;
  status: string;
  fulfillmentChannel: string;
  category: string;
  imageUrl: string;
  images?: string[];
  listingCreated: string;
};

const catalogue = products as AmazonProduct[];
const candles300 = catalogue.filter((product) => product.capacityMl === 300);
const otherProducts = catalogue.filter((product) => product.capacityMl !== 300);
const displayCatalogue = [...candles300, ...otherProducts];
const whatsappNumber = "918535035135";

function orderLink(product: AmazonProduct, business = false) {
  const message = [
    "Hello HIPNO-SPARK!",
    "I want details / to order:",
    product.name,
    `ASIN: ${product.asin}`,
    `SKU: ${product.sku}`,
    ...(product.capacityMl ? [`Size: ${product.capacityMl} ML`] : []),
    business && product.businessPrice
      ? `Business price: ₹${product.businessPrice} per candle (please confirm eligibility)`
      : `Listed price: ${product.price && product.price > 0 ? `₹${product.price}` : "Please confirm"}`,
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
            Browse HIPNO-SPARK candles and Amazon listing details. Updated 300 ML prices are shown below; other listing details are from the catalogue snapshot. Confirm live offers and availability on Amazon.
          </p>
          <p className="mt-4 text-sm text-[#D4AF37]">{catalogue.length} Amazon listings</p>
          <div className="mt-5 flex flex-wrap gap-3"><a href="#300ml" className="rounded-full border border-[#D4AF37]/40 px-4 py-2 text-sm text-[#E8D18A]">300 ML candles</a><a href="#other-products" className="rounded-full border border-white/15 px-4 py-2 text-sm text-neutral-200">Other products</a></div>
        </header>

        <section className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <div id="300ml" className="scroll-mt-5 md:col-span-2 xl:col-span-3"><h2 className="text-2xl font-semibold text-[#E8D18A]">300 ML candle collection</h2><p className="mt-2 text-sm text-neutral-300">Retail ₹420 · MRP ₹1,150 · Business ₹399 · Business MRP ₹999. Website-only promotion: 2%, 5% or 10% off when ordering 2+ candles of the same fragrance.</p></div>
          {displayCatalogue.map((product, index) => {
            const images = product.images ?? [];
            return (
              <div key={`${product.asin}-${product.sku}`} className="contents">
              {index === candles300.length && <div id="other-products" className="mt-8 scroll-mt-5 md:col-span-2 xl:col-span-3"><h2 className="text-2xl font-semibold text-[#E8D18A]">Other products</h2></div>}
              <article className="min-w-0 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#191919] shadow-xl">
                {images.length > 0 ? (
                  <div>
                    <a href={images[0]} target="_blank" rel="noreferrer" className="block aspect-[4/5] w-full bg-[#242424]">
                      <img src={images[0]} alt={product.name} className="h-full w-full object-contain" loading="lazy" />
                    </a>
                    <div className="flex gap-2 overflow-x-auto px-4 py-3">
                      {images.map((src, imageIndex) => (
                        <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={imageIndex === 0 ? `Open front image for ${product.name}` : `Open image ${imageIndex + 1} for ${product.name}`} className="shrink-0 rounded-lg border border-white/10">
                          <img src={src} alt={`${product.name} image ${imageIndex + 1}`} className="h-14 w-14 rounded-lg object-contain bg-black" loading="lazy" />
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
                    <span className="text-neutral-400">{product.capacityMl === 300 ? "300 ML · " : ""}{images.length} image{images.length === 1 ? "" : "s"}</span>
                  </div>
                  <h2 className="break-words text-lg font-semibold leading-7">{product.name}</h2>
                  <p className="mt-3 line-clamp-5 text-sm leading-6 text-neutral-300">{product.description}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                    <div><dt className="text-neutral-500">ASIN</dt><dd className="mt-1 break-all">{product.asin || "—"}</dd></div>
                    <div><dt className="text-neutral-500">Seller SKU</dt><dd className="mt-1 break-all">{product.sku || "—"}</dd></div>
                    <div><dt className="text-neutral-500">Amazon price</dt><dd className="mt-1 text-base font-semibold text-[#E8D18A]">{product.price && product.price > 0 ? `₹${product.price}` : "Not available"}</dd></div>
                    <div><dt className="text-neutral-500">Quantity</dt><dd className="mt-1">{product.quantity || "—"}</dd></div>
                    {product.mrp != null && <div><dt className="text-neutral-500">MRP</dt><dd className="mt-1 line-through">₹{product.mrp.toLocaleString("en-IN")}</dd></div>}
                    {product.businessPrice != null && <div><dt className="text-neutral-500">Business price</dt><dd className="mt-1 text-base font-semibold text-[#E8D18A]">₹{product.businessPrice}</dd></div>}
                    {product.businessMrp != null && <div><dt className="text-neutral-500">Business MRP</dt><dd className="mt-1 line-through">₹{product.businessMrp}</dd></div>}
                  </dl>
                  {product.capacityMl === 300 && product.promotionPercent && product.price ? (
                    <div className="mt-5">
                      <PromotionOrder productName={product.name} price={product.price} promotionPercent={product.promotionPercent} details={[`ASIN: ${product.asin}`, `SKU: ${product.sku}`, "Size: 300 ML"]} />
                    </div>
                  ) : (
                    <a href={orderLink(product)} target="_blank" rel="noreferrer" className="mt-5 block rounded-full bg-[#D4AF37] px-5 py-3 text-center text-sm font-semibold text-black transition hover:bg-[#F0D77A]">Enquire on WhatsApp</a>
                  )}
                  {product.capacityMl === 300 && <div className="mt-3 grid gap-2 sm:grid-cols-2"><a href={orderLink(product, true)} target="_blank" rel="noreferrer" className="rounded-full border border-[#D4AF37]/40 px-3 py-2.5 text-center text-xs font-semibold text-[#E8D18A]">Business enquiry</a><a href={`https://www.amazon.in/dp/${product.asin}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-3 py-2.5 text-center text-xs font-semibold text-white">View on Amazon</a></div>}
                </div>
              </article>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
