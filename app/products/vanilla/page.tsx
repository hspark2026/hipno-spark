import type { Metadata } from "next";
import { products } from "../../../data/candle-products";
import PromotionOrder from "../../../components/PromotionOrder";
export const metadata: Metadata = { title: "Vanilla 300 ML | HIPNO-SPARK", description: "Shop our handmade warm and creamy Vanilla scented soya wax candle." };
export default function VanillaPage() {
 const product = products.find(p => p.id === 2)!;
 return <main className="storefront" style={{minHeight:"100vh",padding:"24px"}}>
 <div style={{maxWidth:1100,margin:"auto"}}>
 <a href="/#collection" className="text-link">← HIPNO-SPARK · All candles</a>
 <div className="detail-wrapper" style={{marginTop:24}}>
 <div className="detail-photo"><img src={product.images[0]} alt="HIPNO-SPARK Vanilla candle" style={{width:"100%",height:"auto",borderRadius:16}} fetchPriority="high"/><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginTop:12}}>{product.images.slice(1).map(src=><a key={src} href={src}><img src={src} alt="Vanilla candle additional view" style={{width:"100%",borderRadius:8}}/></a>)}</div></div>
 <div className="detail-info"><p className="eyebrow">Handmade · 300 ML</p><h1 className="display-heading detail-title">Vanilla Scented Candle</h1><p className="detail-subtitle">{product.subtitle}</p><div className="card-price detail-price"><strong>₹{product.price}</strong><s>₹{product.mrp}</s></div><h2 style={{fontSize:24,marginTop:16}}>Product description</h2><p className="detail-description" style={{fontSize:19,lineHeight:1.65}}>{product.description} A handmade, hand-poured candle for cozy evenings, home décor and thoughtful gifting.</p><ul style={{fontSize:17,lineHeight:1.8,paddingLeft:20,listStyle:"disc"}}>{product.features.map(feature=><li key={feature}>{feature}</li>)}</ul><dl className="detail-spec"><div><dt>Wax</dt><dd>{product.wax}</dd></div><div><dt>Capacity</dt><dd>{product.capacityMl} ML</dd></div><div><dt>Weight</dt><dd>{product.weight}</dd></div></dl><PromotionOrder productName={product.name} price={product.price} promotionPercent={product.promotionPercent} cartProduct={{id:"vanilla-300ml",name:product.name,image:product.images[0],price:product.price,promotionPercent:product.promotionPercent}} details={["Size: 300 ML","Wax: "+product.wax]}/><p className="delivery-note">Never leave a burning candle unattended.</p></div>
 </div></div></main>;
}
