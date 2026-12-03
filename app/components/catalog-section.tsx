"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, PackageOpen, ChevronDown, ArrowUpRight, X, ZoomIn } from "lucide-react";

type Option = { name: string; value: string };
type Variant = { options: Option[]; price: number | null; salePrice: number | null };
type Product = {
  id: string;
  name: string;
  categories: string[];
  description: string;
  price: number | null;
  salePrice: number | null;
  dimensions: { heightCm: number | null; widthCm: number | null; lengthCm: number | null };
  variants: Variant[];
};

const catalogGzipBase64 = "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";


function DescriptionText({ value }: { value: string }) {
  const normalized = (value || "Consulte nossa equipe para mais informações sobre este produto.")
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li)>/gi, "\n\n")
    .replace(/<(strong|b)[^>]*>/gi, "**")
    .replace(/<\/(strong|b)>/gi, "**")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const paragraphs = normalized.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return <div className="iv-product-description">{paragraphs.map((paragraph, index) => (
    <p key={index}>{paragraph.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part
    )}</p>
  ))}</div>;
}

export default function CatalogSection() {
  const [items, setItems] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const binary = atob(catalogGzipBase64);
        const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        const json = await new Response(stream).text();
        if (!cancelled) setItems(JSON.parse(json) as Product[]);
      } catch (error) {
        console.error("Não foi possível carregar o catálogo da Nuvemshop.", error);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const categories = useMemo(
    () => ["Todos", ...Array.from(new Set(items.flatMap((item) => item.categories))).sort((a, b) => a.localeCompare(b, "pt-BR"))],
    [items]
  );
  const filtered = useMemo(() => items.filter((item) => {
    const matchesCategory = activeCategory === "Todos" || item.categories.includes(activeCategory);
    const matchesQuery = !query.trim() || (item.name + " " + item.description + " " + item.categories.join(" ")).toLocaleLowerCase("pt-BR").includes(query.trim().toLocaleLowerCase("pt-BR"));
    return matchesCategory && matchesQuery;
  }), [items, activeCategory, query]);

  const money = (value: number | null) => value == null ? "" : value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  // Fotos individuais enviadas para public/products.
  const imageFor = (name: string): string | null => {
    const n = name.toLocaleLowerCase("pt-BR");
    const compactName = n.replace(/[^a-z0-9]/g, "");
    // Restaura as fotos individuais do catálogo original, sem mexer nas demais associações.
    // Foto oficial do puxador inox escovado 256 mm (guarda-roupa e gaveta).
    if (n.includes("guarda roupa") && n.includes("gaveta")) return "https://s3-sa-east-1.amazonaws.com/rocky-5f8283796b9a59efcb2f4177a8217126/small_21a017f14c1969ed428951d2c21034ff.png";
    if (n.includes("sinai") || n.includes("sinnai")) return "https://images.tcdn.com.br/img/img_prod/842372/puxador_para_movel_ponto_sinnai_il808_dourado_fosco_italy_line_13034_3_45a392e9f0ef505cfc7e553e58a2397f.jpg";
    if (compactName.includes("il03") || ((n.includes("alça") || n.includes("alca")) && (n.includes("polido") || n.includes("italy line"))) || (n.includes("puxador") && n.includes("polido")) || (n.includes("italy line") && n.includes("polido"))) return "https://images.tcdn.com.br/img/img_prod/842372/puxador_para_movel_alca_il03_polido_italy_line_11878_1_40a63dcd879cf47d049e4e7e0d3a43f7.jpg";
    if (n.includes("ponto bolinha")) return "https://dcdn-us.mitiendanube.com/stores/008/567/850/products/164261-03e1f67d0e4c27879d17962220055116-1024-1024.webp";
    if (n.includes("pé de canto") || n.includes("pe de canto")) return "https://img.markferragens.com.br/imagens/7063/2-pe-fixo-de-canto-cromado-100-mm-de-aco-maxima-k7gtqjxntk.png?w=800&h=800&r=10";
    if (n.includes("ares")) return "https://images.tcdn.com.br/img/img_prod/1365076/puxador_para_moveis_ares_preto_fosco_96_e_128mm_akeo_1727_1_5869216b71d133dbfc0e4c7199fe6ee6.jpg";
    if (n.includes("pistão a gás") || n.includes("pistao a gas") || n.includes("pistão gás") || n.includes("pistao gas")) return "https://s3-sa-east-1.amazonaws.com/rocky-5f8283796b9a59efcb2f4177a8217126/small_d86cf1c816b4e9ac627c0703803934c0.png";
    if (n.includes("clean")) return "/products/puxador%20clean%20.WEBP";
    if (n.includes("aço escovado") || n.includes("aco escovado")) return "/products/puxador%20ac%CC%A7o%20escovado.WEBP";
    if (n.includes("cristal")) return "/products/puxador%20cristal%201.WEBP";
    if (n.includes("sophia")) return "/products/sophia.png";
    if (n.includes("abs")) return "/products/puxador%20abs.WEBP";
    if (n.includes("alça") || n.includes("alca") || n.includes("192mm") || n.includes("evidence")) return "/products/puxador%20alc%CC%A7a%20192mm%20dourado.WEBP";
    if (n.includes("entrada") || n.includes("chave")) return "/products/puxador%20entrada%20chave%20.WEBP";
    if (n.includes("esfera") || n.includes("fecho")) return "/products/esfera%20vai%20e%20vem%20.WEBP";
    if (n.includes("dobradiça") || n.includes("dobradica")) {
      if (n.includes("curva")) return "/products/dobradic%CC%A7a%20super%20curva%2036mm.WEBP";
      if (n.includes("branca")) return "/products/dobradic%CC%A7a%20branca%20reta%20baixa%20.WEBP";
      return "/products/dobradica%20reta%2026mm.WEBP";
    }
    if (n.includes("flor de lis")) return "/products/flordelis.png";
    if (n.includes("cabideiro") || n.includes("gancho")) return "/products/suporte%20cabideiro%20aberto%20.WEBP";
    if (n.includes("corrediça") || n.includes("corredica")) return "/products/corredic%CC%A7as.WEBP";
    if (n.includes("colonial luiz xv")) return "https://s3-sa-east-1.amazonaws.com/rocky-5f8283796b9a59efcb2f4177a8217126/0739c28654ff53b19e7b4339907eb686.webp";
    if (n.includes("colonial") || n.includes("flor rústica") || n.includes("flor rustica")) return "/products/colonial.png";
    return null;
  };
  // Mapeamento original do atlas: preserva as fotos de produtos sem correção individual.
  const imageIndexFor = (name: string): number | null => {
    const n = name.toLocaleLowerCase("pt-BR");
    if (n.includes("clean")) return 14;
    if (n.includes("aço escovado") || n.includes("aco escovado")) return 1;
    if (n.includes("cristal")) return 10;
    if (n.includes("abs")) return 21;
    if (n.includes("alça") || n.includes("alca") || n.includes("192mm")) return 12;
    if (n.includes("entrada") || n.includes("chave")) return 19;
    if (n.includes("esfera") || n.includes("fecho")) return 13;
    if (n.includes("dobradiça") || n.includes("dobradica")) { if (n.includes("curva")) return 15; if (n.includes("branca")) return 11; return 16; }
    if (n.includes("cabideiro") || n.includes("gancho")) return 17;
    if (n.includes("corrediça") || n.includes("corredica")) return 26;
    if (n.includes("sophia")) return 10;
    if (n.includes("evidence")) return 12;
    if (n.includes("colonial") || n.includes("flor rústica") || n.includes("flor rustica")) return 0;
    if (n.includes("flor de lis")) return 19;
    if (n.includes("puxador")) return 0;
    return null;
  };
  const atlasStyle = (index: number): any => ({ backgroundImage: "url(/products/inovart-atlas.webp)", backgroundRepeat: "no-repeat", backgroundSize: "500% 600%", backgroundPosition: ((index % 5) * 25) + "% " + (Math.floor(index / 5) * 20) + "%" });
  const categoryImageFor = (category: string): string | null => {
    const c = category.toLocaleLowerCase("pt-BR");
    if (c.includes("puxador")) return "/products/puxadores%20.JPG";
    if (c.includes("kit")) return "/products/kits.JPG";
    if (c.includes("ferragem")) return "/products/ferragens.WEBP";
    if (c.includes("gancho")) return "/products/ganchos.WEBP";
    if (c.includes("corrediça") || c.includes("corredica")) return "/products/corredic%CC%A7as.WEBP";
    if (c.includes("dobradiça") || c.includes("dobradica")) return "/products/dobradic%CC%A7as.AVIF";
    return null;
  };


  return (
    <section className="iv-catalog-section" id="catalogo">
        <style jsx global>{`
          .iv-catalog-contact{cursor:pointer}
          .iv-category-thumb{display:inline-block;width:44px;height:44px;object-fit:cover;vertical-align:middle;margin-right:8px;border-radius:7px;background:#fff;flex:0 0 44px}
          .iv-catalog-categories button{display:inline-flex;align-items:center;gap:2px}
          .iv-catalog-image>img{background-color:#fff;object-fit:contain}
          .iv-product-modal-photo>img{min-height:440px;background-color:#fff;object-fit:contain}
          @media(max-width:680px){.iv-product-modal-photo>img{min-height:260px}}
          .iv-product-modal-backdrop{position:fixed;inset:0;z-index:1000;background:rgba(12,20,26,.72);display:grid;place-items:center;padding:22px;backdrop-filter:blur(8px)}
          .iv-product-modal{position:relative;width:min(920px,100%);max-height:min(88vh,820px);overflow:auto;background:#fff;display:grid;grid-template-columns:1fr 1fr;color:#18232b;box-shadow:0 24px 90px #0004}
          .iv-product-modal-close{position:absolute;right:14px;top:10px;z-index:2;width:38px;height:38px;border:0;background:#fff;border-radius:50%;font-size:28px;line-height:1;cursor:pointer}
          .iv-product-modal-photo{min-height:440px;background:#fff;display:grid;place-items:center}
          .iv-product-modal-photo img{width:100%;height:100%;max-height:680px;object-fit:contain;padding:9%;box-sizing:border-box}
          .iv-product-modal-content{padding:clamp(28px,5vw,56px);display:flex;flex-direction:column;justify-content:center;gap:17px}
          .iv-product-modal-content h3{font:500 clamp(28px,3.5vw,42px)/1.08 Manrope;margin:0;letter-spacing:-1.5px}
          .iv-product-modal-content p{font-size:13px;line-height:1.8;color:#687780;margin:0}
          .iv-product-modal-dimensions{font-size:11px;color:#536d7c}
          .iv-product-modal-variants>strong{font-size:11px;display:block;margin-bottom:10px}
          .iv-product-modal-variants>div{display:flex;flex-wrap:wrap;gap:8px}
          .iv-product-modal-variants button{border:1px solid #d9e0e4;background:#fff;padding:9px 12px;font-size:11px;cursor:pointer}
          .iv-product-modal-variants button.is-selected{border-color:#334f61;background:#edf2f5}
          .iv-product-modal-buyrow label{font-size:11px;font-weight:600;display:flex;justify-content:space-between;align-items:center}
          .iv-product-modal-buyrow label span{display:flex;align-items:center;gap:14px}
          .iv-product-modal-buyrow button{border:1px solid #d9e0e4;background:#fff;width:30px;height:30px;font-size:17px;cursor:pointer}
          .iv-product-modal-price{font-size:22px;font-weight:600}
          @media(max-width:680px){.iv-product-modal{grid-template-columns:1fr;max-height:90vh}.iv-product-modal-photo{min-height:260px;height:34vh}.iv-product-modal-photo img{max-height:34vh}.iv-product-modal-content{padding:25px}.iv-product-modal-content h3{font-size:29px}}
        `}</style>

      <div className="iv-catalog-inner">
        <div className="iv-section-heading iv-catalog-heading">
          <div>
            <span className="iv-kicker">CATÁLOGO INOVART</span>
            <h2>Todos os produtos.<br /><em>Um só lugar.</em></h2>
          </div>
          <p>Explore o catálogo completo de puxadores, dobradiças e ferragens. Escolha uma categoria ou pesquise pelo produto.</p>
        </div>

        <div className="iv-catalog-tools">
          <label className="iv-catalog-search">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar produto..." aria-label="Buscar produto" />
          </label>
          <div className="iv-catalog-categories" role="group" aria-label="Filtrar por categoria">
            {categories.map((category) => (
              <button key={category} type="button" className={activeCategory === category ? "is-active" : ""} onClick={() => setActiveCategory(category)}>
                {categoryImageFor(category) ? <img className="iv-category-thumb" src={categoryImageFor(category)!} alt="" /> : null}
                {category}
                {category === "Todos" ? <span>{items.length}</span> : <span>{items.filter((item) => item.categories.includes(category)).length}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="iv-catalog-count">{filtered.length} {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}</div>
        <div className="iv-catalog-grid">
          {filtered.map((item) => (
            <article className="iv-catalog-card" key={item.id}>
              <div className="iv-catalog-image" style={{ aspectRatio: "1 / 1", backgroundColor: "#fff" }}>
                {imageFor(item.name) ? <img src={imageFor(item.name)!} alt={item.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", background: "#fff" }} /> : imageIndexFor(item.name) !== null ? <div role="img" aria-label={item.name} style={{ ...atlasStyle(imageIndexFor(item.name)!), width: "100%", height: "100%" }} /> : <div className="iv-catalog-placeholder"><PackageOpen size={27} strokeWidth={1.2} /><span>IMAGEM EM BREVE</span></div>}
                <span className="iv-catalog-category">{item.categories[0]}</span>
              </div>
              <div className="iv-catalog-info">
                <div className="iv-catalog-meta">{item.categories.join(" · ")}</div>
                <h3>{item.name}</h3>
                <div className="iv-catalog-price">
                  {item.salePrice != null ? <><strong>{money(item.salePrice)}</strong>{item.price != null && item.price > item.salePrice ? <del>{money(item.price)}</del> : null}</> : item.price != null ? <strong>{money(item.price)}</strong> : <span>Consulte</span>}
                </div>
                <details className="iv-catalog-description">
                  <summary>Descrição e medidas <ChevronDown size={15} /></summary>
                  <p>{item.description}</p>
                  {item.dimensions && [item.dimensions.heightCm, item.dimensions.widthCm, item.dimensions.lengthCm].some((value) => value != null && value > 0) ? (
                    <small>Dimensões no cadastro: {[item.dimensions.heightCm, item.dimensions.widthCm, item.dimensions.lengthCm].map((value) => value && value > 0 ? value.toLocaleString("pt-BR") + " cm" : "—").join(" × ")}</small>
                  ) : null}
                </details>
                <button className="iv-catalog-contact" type="button" onClick={() => { setSelectedProduct(item); setSelectedVariant(0); setQuantity(1); }}>
                  VER DETALHES E OPÇÕES <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
        {selectedProduct ? (
          <div className="iv-product-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
            <section className="iv-product-modal" role="dialog" aria-modal="true" aria-label={selectedProduct.name}>
              <button className="iv-product-modal-close" type="button" onClick={() => setSelectedProduct(null)} aria-label="Fechar">×</button>
              <div className="iv-product-modal-photo">
                {imageFor(selectedProduct.name) ? <button type="button" className="iv-product-image-zoom" onClick={() => setImagePreview(imageFor(selectedProduct.name)!)} aria-label="Ampliar foto do produto"><img src={imageFor(selectedProduct.name)!} alt={selectedProduct.name} style={{ width: "100%", height: "100%", objectFit: "contain", background: "#fff" }} /><span><ZoomIn size={18}/> AMPLIAR FOTO</span></button> : imageIndexFor(selectedProduct.name) !== null ? <div role="img" aria-label={selectedProduct.name} style={{ ...atlasStyle(imageIndexFor(selectedProduct.name)!), width: "100%", height: "100%" }} /> : <div className="iv-catalog-placeholder"><PackageOpen size={30}/><span>IMAGEM EM BREVE</span></div>}
              </div>
              <div className="iv-product-modal-content">
                <span className="iv-kicker">{selectedProduct.categories.join(" · ")}</span>
                <h3>{selectedProduct.name}</h3>
                <DescriptionText value={selectedProduct.description} />
                {selectedProduct.dimensions && [selectedProduct.dimensions.heightCm, selectedProduct.dimensions.widthCm, selectedProduct.dimensions.lengthCm].some(v => v != null && v > 0) ? <small className="iv-product-modal-dimensions">Medidas: {[selectedProduct.dimensions.heightCm, selectedProduct.dimensions.widthCm, selectedProduct.dimensions.lengthCm].map(v => v && v > 0 ? v.toLocaleString("pt-BR")+" cm" : "—").join(" × ")}</small> : null}
                {selectedProduct.variants.length > 0 ? <div className="iv-product-modal-variants"><strong>Escolha a variação</strong><div>{selectedProduct.variants.map((variant,index) => <button type="button" key={index} className={selectedVariant===index ? "is-selected" : ""} onClick={() => setSelectedVariant(index)}>{variant.options.map(o=>o.value).join(" / ") || "Opção "+(index+1)}</button>)}</div></div> : null}
                <div className="iv-product-modal-buyrow"><label>Quantidade <span><button type="button" onClick={()=>setQuantity(q=>Math.max(1,q-1))}>−</button>{quantity}<button type="button" onClick={()=>setQuantity(q=>q+1)}>+</button></span></label></div>
                <div className="iv-product-modal-price">{money(selectedProduct.variants[selectedVariant]?.salePrice ?? selectedProduct.variants[selectedVariant]?.price ?? selectedProduct.salePrice ?? selectedProduct.price) || "Consulte"}</div>
                <a className="iv-catalog-contact" href={`https://wa.me/5511963357494?text=${encodeURIComponent("Olá! Tenho interesse em "+selectedProduct.name+(selectedProduct.variants[selectedVariant] ? " — "+selectedProduct.variants[selectedVariant].options.map(o=>o.value).join(" / ") : "")+" — quantidade: "+quantity)}`} target="_blank" rel="noreferrer">CONSULTAR NO WHATSAPP <ArrowUpRight size={15}/></a>
              </div>
            </section>
          </div>
        ) : null}
        {imagePreview ? <div className="iv-image-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setImagePreview(null); }}><button type="button" onClick={() => setImagePreview(null)} aria-label="Fechar imagem"><X size={24}/></button><img src={imagePreview} alt="Foto ampliada do produto" /></div> : null}
        {items.length === 0 ? <p className="iv-catalog-loading">Carregando produtos da Nuvemshop…</p> : null}
      </div>
    </section>
  );
}
