"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import CinematicIntro from "./cinematic-intro";
import BannerCarousel from "./banner-carousel";

const Product3DViewer = dynamic(() => import("./product-3d-viewer"), {
  ssr: false,
  loading: () => <div className="iv-3d-loading-shell">Preparando a experiência 3D…</div>,
});


const INSTAGRAM_URL = "https://www.instagram.com/inovartpuxadores/";
const WHATSAPP_URL = "https://wa.me/5511963357494?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Inovart%20e%20quero%20mais%20informa%C3%A7%C3%B5es.";

const products = [
  {
    id: "sophia",
    name: "Puxador Sophia",
    family: "Design contemporâneo",
    measure: "Ø 3,3 cm · altura 2 cm",
    detail: "Formato redondo, proporção delicada e presença discreta.",
    imagePath: "/products/sophia.png",
    modelPath: "inovart/models/puxador-sophia.glb",
    accent: "champagne",
  },
  {
    id: "colonial",
    name: "Puxador Colonial Flor Rústica",
    family: "Linha clássica",
    measure: "15 × 5 × 5 cm",
    detail: "Um acabamento de personalidade para composições acolhedoras.",
    imagePath: "/products/colonial.png",
    modelPath: "inovart/models/puxador-colonial.glb",
    accent: "bronze",
  },
  {
    id: "bertolini",
    name: "Puxador Evidence Bertolini",
    family: "Linha contemporânea",
    measure: "Furação: 192 mm",
    detail: "Medida entre furos informada para instalação; dimensão total aproximada de 25 cm.",
    imagePath: "/products/bertolini.png",
    modelPath: "inovart/models/puxador-bertolini.glb",
    accent: "chrome",
  },
  {
    id: "flor-de-lis",
    name: "Gancho Flor de Lis",
    family: "Linha decorativa",
    measure: "11 cm · comprimento total",
    detail: "Detalhe ornamental com presença e funcionalidade.",
    imagePath: "/products/flor-de-lis.png",
    modelPath: "inovart/models/flor-de-lis.glb",
    accent: "gold",
  },
] as const;

type Product = (typeof products)[number];
type CartLine = { id: string; quantity: number };

const categories = [
  { number: "01", title: "Puxadores", copy: "Detalhes que transformam o móvel.", image: "pull", imagePath: "/products/puxadores%20.JPG" },
  { number: "02", title: "Dobradiças", copy: "Movimento preciso em cada abertura.", image: "hinge", imagePath: "/products/dobradic%CC%A7as.AVIF" },
  { number: "03", title: "Ferragens", copy: "Soluções funcionais para seus projetos.", image: "hardware", imagePath: "/products/ferragens.WEBP" },
  { number: "04", title: "Ganchos", copy: "Praticidade e organização nos detalhes.", image: "accessory", imagePath: "/products/ganchos.WEBP" },
  { number: "05", title: "Corrediças", copy: "Deslizamento suave para gavetas.", image: "hardware", imagePath: "/products/corredic%CC%A7as.WEBP" },
  { number: "06", title: "Kits", copy: "Conjuntos prontos para seus projetos.", image: "pull", imagePath: "/products/kits.JPG" },
];

type Assets = Record<string, string>;

function moneyPlaceholder() {
  return "R$ 000,00";
}

function Brand({ logo }: { logo?: string }) {
  return (
    <a className="iv-brand" href="#inicio" aria-label="Inovart Puxadores — início">
      {logo ? (
        <img src={logo} alt="Inovart Puxadores" />
      ) : (
        <span className="iv-brand-wordmark">
          <strong>INOVART</strong>
          <small>PUXADORES</small>
        </span>
      )}
    </a>
  );
}

function ProductArtwork({ accent, index }: { accent: string; index: number }) {
  return (
    <div className={`iv-product-art iv-art-${accent}`} aria-hidden="true">
      <span className="iv-art-shadow" />
      <span className={index === 0 ? "iv-art-knob" : "iv-art-bar"}>
        <i />
        {index !== 0 ? <b /> : null}
      </span>
      {index === 0 ? <span className="iv-art-base" /> : null}
      <span className="iv-art-reflection" />
    </div>
  );
}

export default function Storefront() {
  const [assets, setAssets] = useState<Assets>({});
  const [activeModel, setActiveModel] = useState<string>("sophia");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [cameraMode, setCameraMode] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartReady, setCartReady] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [instagramPosts, setInstagramPosts] = useState<Array<{id:string;caption?:string;media_type:string;media_url?:string;thumbnail_url?:string;permalink:string}>>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/media", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { assets: {} }))
      .then((data: { assets?: Assets }) => {
        if (!cancelled) setAssets(data.assets ?? {});
      })
      .catch(() => {
        if (!cancelled) setAssets({});
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/instagram-feed", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : { posts: [] })
      .then((data: { posts?: Array<{id:string;caption?:string;media_type:string;media_url?:string;thumbnail_url?:string;permalink:string}> }) => {
        if (!cancelled) setInstagramPosts(data.posts ?? []);
      })
      .catch(() => { if (!cancelled) setInstagramPosts([]); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("inovart-cart-v1");
      if (saved) {
        const parsed = JSON.parse(saved) as CartLine[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // A malformed cart is ignored safely.
    }
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) {
      try {
        window.localStorage.setItem("inovart-cart-v1", JSON.stringify(cart));
      } catch {
        // The cart remains usable for the current visit if storage is unavailable.
      }
    }
  }, [cart, cartReady]);

  useEffect(() => {
    const favicon = assets["inovart/favicon.png"];
    if (!favicon) return;
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = favicon;
  }, [assets]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartProducts = useMemo(
    () =>
      cart
        .map((line) => ({
          ...line,
          product: products.find((product) => product.id === line.id),
        }))
        .filter((line): line is CartLine & { product: Product } => Boolean(line.product)),
    [cart]
  );

  function addToCart(id: string) {
    setCart((current) => {
      const found = current.find((line) => line.id === id);
      if (found) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + 1 } : line
        );
      }
      return [...current, { id, quantity: 1 }];
    });
    setCheckoutMessage("");
    setCartOpen(true);
  }

  function changeQuantity(id: string, amount: number) {
    setCart((current) =>
      current
        .map((line) =>
          line.id === id ? { ...line, quantity: Math.max(0, line.quantity + amount) } : line
        )
        .filter((line) => line.quantity > 0)
    );
  }

  function removeLine(id: string) {
    setCart((current) => current.filter((line) => line.id !== id));
  }

  async function copyOrder() {
    const text = [
      "PEDIDO — INOVART PUXADORES",
      ...cartProducts.map(
        ({ product, quantity }) => `${quantity}x ${product.name} — ${moneyPlaceholder()}`
      ),
      "Valores a confirmar.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("Lista do pedido copiada.");
    } catch {
      setCopyMessage("Não foi possível copiar automaticamente neste navegador.");
    }
  }

  async function startCheckout() {
    setCheckoutMessage("A integração de checkout será ativada após vincular os produtos e variantes da Nuvemshop.");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartProducts.map(({ product, quantity }) => ({
            productId: product.id,
            quantity,
          })),
        }),
      });
      const data = (await response.json()) as { checkout_url?: string; error?: string };
      if (response.ok && data.checkout_url) {
        window.location.assign(data.checkout_url);
        return;
      }
      if (data.error) setCheckoutMessage(data.error);
    } catch {
      setCheckoutMessage("Não foi possível iniciar o checkout agora.");
    }
  }

  function explore3d(id: string, useCamera = false) {
    setActiveModel(id);
    setCameraMode(useCamera);
    setViewerOpen(true);
  }

  const introVideo = "/abertura-desktop%20.mp4";
  const introVideoMobile = "/abertura-mobile.mp4";
  const heroImage = assets["inovart/hero.jpg"];
  const logoImage = assets["inovart/logo.png"];

  return (
    <main className="iv-site" id="inicio">
      <CinematicIntro src={introVideo} mobileSrc={introVideoMobile} poster={heroImage} />

      <div className="iv-topline">
        <span>DESIGN · FUNCIONALIDADE · PERSONALIDADE</span>
        <span>INOVART PUXADORES</span>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
          <Instagram size={13} /> @inovartpuxadores
        </a>
      </div>

      <header className="iv-header">
        <Brand logo={logoImage} />
        <nav className={mobileMenuOpen ? "iv-nav is-open" : "iv-nav"} aria-label="Navegação principal">
          <a href="#mais-vendidos" onClick={() => setMobileMenuOpen(false)}>Mais vendidos</a>
          <a href="#categorias" onClick={() => setMobileMenuOpen(false)}>Categorias</a>
          <a href="#iv-3d" onClick={() => setMobileMenuOpen(false)}>Explore em 3D</a>
          <a href="#catalogo" onClick={() => setMobileMenuOpen(false)}>Todos os produtos</a>
          <a href="#instagram" onClick={() => setMobileMenuOpen(false)}>Instagram</a>
        </nav>
        <div className="iv-header-actions">
          <a className="iv-header-instagram" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram da Inovart">
            <Instagram size={19} />
          </a>
          <button className="iv-cart-trigger" type="button" onClick={() => setCartOpen(true)} aria-label={`Abrir sacola, ${cartCount} itens`}>
            <ShoppingBag size={19} />
            <span>MINHA SACOLA</span>
            <b>{cartCount}</b>
          </button>
          <button
            className="iv-menu-trigger"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <BannerCarousel />

      <section className="iv-products-section" id="mais-vendidos">
        <div className="iv-section-heading">
          <div>
            <span className="iv-kicker">SELEÇÃO INOVART</span>
            <h2>Mais vendidos.<br /><em>Mais personalidade.</em></h2>
          </div>
          <p>Uma seleção inicial de modelos para explorar, comparar e adicionar à sua sacola.</p>
        </div>

        <div className="iv-product-grid">
          {products.map((product, index) => (
            <article className="iv-product-card" key={product.id}>
              <div className="iv-product-image">
                <span className="iv-product-badge">DESTAQUE</span>
                <img className="iv-product-static-image" src={product.imagePath} alt={product.name} loading="lazy" />
              </div>
              <div className="iv-product-card-info">
                <div className="iv-product-meta">{product.family}</div>
                <h3>{product.name}</h3>
                <p className="iv-product-measure">{product.measure}</p>
                <p className="iv-product-detail">{product.detail}</p>
                <div className="iv-product-buy-row">
                  <div>
                    <span className="iv-price">{moneyPlaceholder()}</span>
                    <small>VALOR A CONFIRMAR</small>
                  </div>
                </div>
                <div className="iv-product-view-actions">
                  <button type="button" onClick={() => explore3d(product.id, false)}>
                    EXPLORAR EM 3D
                  </button>
                  <button type="button" onClick={() => explore3d(product.id, true)}>
                    VER NO MEU ESPAÇO
                  </button>
                  <button className="iv-add-cart-button" type="button" onClick={() => addToCart(product.id)}>
                    ADICIONAR AO CARRINHO <ShoppingBag size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {viewerOpen ? (
        <Product3DViewer
          products={products.map((product) => ({
            id: product.id,
            name: product.name,
            modelPath: product.modelPath,
            measure: product.measure,
          }))}
          assets={assets}
          activeId={activeModel}
          onSelect={setActiveModel}
          open={true}
          initialCameraMode={cameraMode}
          onClose={() => setViewerOpen(false)}
        />
      ) : null}

      <section className="iv-categories-section" id="categorias">
        <div className="iv-section-heading">
          <div>
            <span className="iv-kicker">ENCONTRE O QUE PRECISA</span>
            <h2>Um universo de<br /><em>possibilidades.</em></h2>
          </div>
          <p>Organizamos as linhas para facilitar a descoberta. Novos itens serão adicionados ao catálogo gradualmente.</p>
        </div>
        <div className="iv-category-grid">
          {categories.map((category) => (
            <a className="iv-category-card" href="#catalogo" key={category.number}>
              <div className={`iv-category-art iv-category-art-${category.image}`} style={{ position: "relative", overflow: "hidden", background: "#f4f4f2" }}>
                <img src={category.imagePath} alt={category.title} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="iv-category-card-foot">
                <span className="iv-category-number">{category.number}</span>
                <div><h3>{category.title}</h3><p>{category.copy}</p></div>
                <ArrowUpRight size={20} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="iv-instagram-section" id="instagram">
        <div className="iv-instagram-copy">
          <span className="iv-kicker">INSPIRAÇÃO QUE CONTINUA</span>
          <h2>O universo Inovart<br /><em>também está no Instagram.</em></h2>
          <p>Acompanhe novidades, referências e detalhes que inspiram novos projetos.</p>
          <a className="iv-button iv-button-dark" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            <Instagram size={17} /> @INOVARTEPUXADORES <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="iv-instagram-feed">
          {instagramPosts.length ? instagramPosts.slice(0,6).map((post) => (
            <a className="iv-instagram-post" href={post.permalink} key={post.id} target="_blank" rel="noreferrer">
              {post.media_url || post.thumbnail_url ? <img src={post.media_type === "VIDEO" ? post.thumbnail_url : post.media_url} alt={post.caption?.slice(0,100) || "Publicação da Inovart no Instagram"} loading="lazy" /> : <span>INOVART</span>}
              <span className="iv-instagram-post-overlay"><Instagram size={18} /> VER PUBLICAÇÃO</span>
            </a>
          )) : (
            <div className="iv-instagram-preview" style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 10, letterSpacing: "1.8px", color: "#71808c" }}>PRÉVIA DO FEED</span>
                <span style={{ fontSize: 11, color: "#71808c" }}>@inovartpuxadores</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
                
                {[
                  { image: "https://www.redefinehardware.com/cdn/shop/files/Redefine_Hardware_Brass_Bar_Cabinet_Pull.jpg?v=1771605295&width=2048", label: "Puxadores em madeira natural" },
                  { image: "https://momohandles.com.au/cdn/shop/files/KPH400.AORW-5.jpg?v=1758787797&width=1400", label: "Guarda-roupa com puxadores em madeira" },
                  { image: "https://www.nitori-net.jp/ecstatic/image/product/2110500004137/211050000413717.jpg?imdensity=1&imwidth=500&ts=20251202120617875", label: "Detalhe de dobradiça" },
                  { image: "https://www.myknobs.com/images/product/addl/xxl/richelieu-bp7348256900-install-2.webp", label: "Ferragens em armários de madeira" },
                  { image: "https://www.decorhandles.co.za/cdn/shop/files/Modern-slim-cabinet-handle-in-matt-brass-finish-on-modern-timber-server_39a21d58-b385-42d0-81c7-b9d203e49740.png?v=1778838051", label: "Puxadores em acabamento dourado" },
                  { image: "https://static.wixstatic.com/media/e4c753_a16ad7684c9b418db8a0901d903f6e86~mv2.png/v1/fill/w_980%2Ch_982%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/e4c753_a16ad7684c9b418db8a0901d903f6e86~mv2.png", label: "Puxador clássico em cômoda" },
                ].map((post) => (
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" key={post.image} aria-label={post.label}
                    style={{ display: "block", position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: "#edf1f4" }}>
                    <img src={post.image} alt={post.label} loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "end", padding: 12, color: "#fff", fontSize: 10, lineHeight: 1.4, letterSpacing: ".3px", background: "linear-gradient(transparent 48%, rgba(15,25,32,.62))" }}>{post.label}</span>
                  </a>
                ))}
              </div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 15, fontSize: 10, letterSpacing: "1.2px", fontWeight: 700 }}>
                VER PERFIL NO INSTAGRAM <ArrowUpRight size={14} />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="iv-final-cta">
        <span className="iv-kicker">O PRÓXIMO DETALHE É SEU</span>
        <h2>Seu projeto merece<br /><em>um toque Inovart.</em></h2>
        <a className="iv-button iv-button-white" href="#mais-vendidos">ESCOLHER MEUS DETALHES <ArrowRight size={16} /></a>
      </section>

      <footer className="iv-footer">
        <div className="iv-footer-main">
          <Brand logo={logoImage} />
          <p>Puxadores, dobradiças e ferragens<br />para dar vida aos seus projetos.</p>
          <div className="iv-footer-links">
            <a href="#mais-vendidos">Mais vendidos</a>
            <a href="#categorias">Categorias</a>
            <a href="#catalogo">Todos os produtos</a>
            <a href="#iv-3d">Explore em 3D</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
          </div>
          <div className="iv-footer-socials"><a className="iv-footer-social" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={17} /> @inovartpuxadores</a><a className="iv-footer-social" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a></div>
        </div>
        <div className="iv-footer-bottom">
          <span>© {new Date().getFullYear()} INOVART PUXADORES. TODOS OS DIREITOS RESERVADOS.</span>
          <span>DESENVOLVIDO COM CRIAR DIGITAL</span>
        </div>
      </footer>

      <a className="iv-whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Falar com a Inovart pelo WhatsApp">WhatsApp</a>\n\n      {cartOpen ? (
        <div className="iv-cart-layer" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false);
        }}>
          <aside className="iv-cart-drawer" role="dialog" aria-modal="true" aria-label="Minha sacola">
            <div className="iv-cart-head">
              <div><span className="iv-kicker">SELEÇÃO INOVART</span><h2>Minha sacola <small>({cartCount})</small></h2></div>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Fechar sacola"><X size={21} /></button>
            </div>
            {cartProducts.length ? (
              <>
                <div className="iv-cart-items">
                  {cartProducts.map(({ product, quantity }) => (
                    <div className="iv-cart-line" key={product.id}>
                      <div className={`iv-cart-mini iv-mini-${product.accent}`}><span /></div>
                      <div className="iv-cart-line-info">
                        <strong>{product.name}</strong>
                        <small>{product.measure}</small>
                        <b>{moneyPlaceholder()}</b>
                        <div className="iv-quantity">
                          <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label="Diminuir quantidade"><Minus size={13} /></button>
                          <span>{quantity}</span>
                          <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label="Aumentar quantidade"><Plus size={13} /></button>
                        </div>
                      </div>
                      <button type="button" className="iv-remove-line" onClick={() => removeLine(product.id)} aria-label={`Remover ${product.name}`}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
                <div className="iv-cart-summary">
                  <div><span>Subtotal</span><strong>A definir</strong></div>
                  <small>Os valores serão confirmados antes da liberação do checkout.</small>
                  <button type="button" className="iv-checkout-button" onClick={startCheckout}>FINALIZAR NA NUVEMSHOP <ArrowUpRight size={16} /></button>
                  <button type="button" className="iv-copy-order" onClick={copyOrder}>COPIAR LISTA DO PEDIDO</button>
                  {checkoutMessage ? <p className="iv-cart-feedback" role="status">{checkoutMessage}</p> : null}
                  {copyMessage ? <p className="iv-cart-feedback" role="status">{copyMessage}</p> : null}
                </div>
              </>
            ) : (
              <div className="iv-cart-empty">
                <ShoppingBag size={34} />
                <strong>Sua sacola está vazia.</strong>
                <p>Adicione suas peças favoritas para montar um pedido.</p>
                <button type="button" onClick={() => setCartOpen(false)}>CONTINUAR EXPLORANDO</button>
              </div>
            )}
          </aside>
        </div>
      ) : null}
    </main>
  );
}
