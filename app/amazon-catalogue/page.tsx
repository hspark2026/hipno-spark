import products from "../../data/amazon-products.json";
import PromotionOrder from "../../components/PromotionOrder";
import Navbar from "../../components/Navbar";
import { emailLink } from "../../lib/contact";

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
  return emailLink(business ? "HIPNO-SPARK | Business order enquiry" : "HIPNO-SPARK | Product enquiry", message);
}

export default function AmazonCataloguePage() {
  return (
    <main className="catalogue-main">
      <Navbar />
      <div className="content-width catalogue-inner">
        <header className="catalogue-header">
          <p className="eyebrow">HIPNO-SPARK · Handmade candles</p>
          <h1 className="display-heading">The complete catalogue.</h1>
          <p>Explore our handmade candle collection and Amazon listing details. Website-only promotions apply to eligible 300 ML orders. Confirm current Amazon offers and availability on the Amazon product page.</p>
          <div className="catalogue-jump"><a href="#300ml" className="button button-primary">300 ML collection</a><a href="#other-products" className="button button-outline">Other products</a><a href="/#collection" className="button button-outline">Shop fragrances</a></div>
          <p style={{marginTop: 15}}>{catalogue.length} Amazon listings</p>
        </header>
        <section className="catalogue-grid">
          <div id="300ml" className="catalogue-heading"><h2>300 ML handmade candle collection</h2><p>Retail ₹420 · MRP ₹1,150 · Business ₹399 · Business MRP ₹999. Mix & match any 2+ 300 ML candles to unlock website-only discounts of 2%, 5% or 10% on each candle.</p></div>
          {displayCatalogue.map((product, index) => {
            const images = product.images ?? [];
            return (
              <div key={`${product.asin}-${product.sku}`} className="contents">
                {index === candles300.length && <div id="other-products" className="catalogue-heading"><h2>Other products</h2><p>Discover additional sizes, styles and collections.</p></div>}
                <article className="catalogue-card">
                  {images.length > 0 ? <div>
                    <a href={images[0]} target="_blank" rel="noreferrer" className="product-media" aria-label={`Open front image for ${product.name}`}><img src={images[0]} alt={product.name} loading="lazy" /></a>
                    <div className="catalogue-gallery">{images.map((src, imageIndex) => <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={imageIndex === 0 ? `Open front image for ${product.name}` : `Open image ${imageIndex + 1} for ${product.name}`}><img src={src} alt="" loading="lazy" /></a>)}</div>
                  </div> : <div className="catalogue-placeholder">Product photo not available in the website catalogue</div>}
                  <div className="catalogue-card-body">
                    <div className="catalogue-status"><span>{product.status || "Status unavailable"}</span><span>{product.capacityMl === 300 ? "300 ML · " : ""}{images.length} images</span></div>
                    <h3>{product.name}</h3>
                    <p className="line-clamp-5">{product.description}</p>
                    <div className="card-price"><strong>{product.price && product.price > 0 ? `₹${product.price}` : "Price unavailable"}</strong>{product.mrp != null && <s>₹{product.mrp.toLocaleString("en-IN")}</s>}</div>
                    <details className="care-details"><summary>Listing details</summary><dl className="catalogue-facts">
                      <div><dt>ASIN</dt><dd>{product.asin || "—"}</dd></div>
                      <div><dt>Seller SKU</dt><dd>{product.sku || "—"}</dd></div>
                      <div><dt>Catalogue stock</dt><dd>{product.quantity || "—"}</dd></div>
                      <div><dt>Amazon snapshot price</dt><dd>{product.price && product.price > 0 ? `₹${product.price}` : "Not available"}</dd></div>
                    </dl></details>
                    <div style={{marginTop: 16}}>
                    {product.capacityMl === 300 && product.promotionPercent && product.price ? <PromotionOrder productName={product.name} price={product.price} promotionPercent={product.promotionPercent} cartProduct={{ id: product.asin === "B0HTQ77JBD" ? "B0HX8JJKZ6" : product.asin, name: product.name, image: images[0] || "", price: product.price, promotionPercent: product.promotionPercent }} details={[`ASIN: ${product.asin}`, `SKU: ${product.sku}`, "Size: 300 ML"]} /> : <a href={orderLink(product)} className="button button-primary full-width">Enquire by email ↗</a>}
                    </div>
                    {product.capacityMl === 300 && <div className="detail-business"><div><p className="eyebrow">Business orders</p><p><strong>₹{product.businessPrice}</strong> <s>₹{product.businessMrp}</s></p></div><a href={orderLink(product, true)} className="text-link">Enquire ↗</a></div>}
                    {product.asin && <div className="catalogue-links"><a href={`https://www.amazon.in/dp/${product.asin}`} target="_blank" rel="noreferrer" className="button button-outline full-width">View on Amazon ↗</a></div>}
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
