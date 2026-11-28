import { ArrowDown, ArrowRight, ArrowUpRight, Menu, Search, ShoppingBag, Sparkles } from "lucide-react";
import CinematicIntro from "./components/cinematic-intro";
import HandleExplorer from "./components/handle-explorer";

const categories = [
  { n: "01", name: "Puxadores", detail: "O detalhe que muda tudo", shape: "handle" },
  { n: "02", name: "Dobradiças", detail: "Precisão em cada movimento", shape: "hinge" },
  { n: "03", name: "Corrediças", detail: "Deslize com suavidade", shape: "rail" },
  { n: "04", name: "Acessórios", detail: "Funcionalidade e acabamento", shape: "accessory" },
];
const products = [
  { name: "Puxador Colonial Flor Rústica", dimensions: "15 × 5 × 5 cm", note: "Comprimento × largura × altura" },
  { name: "Gancho Flor de Lis", dimensions: "11 cm", note: "Comprimento total, de ponta a ponta" },
  { name: "Puxador Evidence Bertolini", dimensions: "25 × 3,5 × 2,5 cm", note: "Furação: 19,2 cm entre furos · medidas totais aproximadas" },
  { name: "Puxador Sophia", dimensions: "Ø 3,3 × 2 cm", note: "Formato redondo · diâmetro × altura" },
];

function Mark() { return <a className="brand" href="#inicio" aria-label="Inovart início"><span className="brand-symbol">i<span>.</span></span><span className="brand-name">INOVART<small>PUXADORES & FERRAGENS</small></span></a>; }
function ProductShape({ index }: { index: number }) { return <div className={`product-art art-${index+1}`}><div className="art-plinth"/><div className="art-handle"><i/><b/></div><span className="art-glow"/></div>; }

export default function Home() {
 return <main id="inicio">
  <CinematicIntro />
  <div className="announcement"><span>DESIGN QUE SE SENTE NOS DETALHES</span><span className="announce-dot">✳</span><span>CONDIÇÕES ESPECIAIS NA LOJA</span><span className="announce-dot">✳</span><span>INSPIRE-SE. TRANSFORME.</span></div>
  <header className="header"><Mark/><nav><a href="#colecoes">Coleções</a><a href="#categorias">Categorias</a><a href="#universo">Inspiração</a><a href="#sobre">A Inovart</a></nav><div className="header-actions"><button aria-label="Buscar"><Search size={18}/></button><button aria-label="Sacola"><ShoppingBag size={18}/></button><button className="menu" aria-label="Menu"><Menu size={20}/></button></div></header>
  <section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> DESIGN • ARQUITETURA • DETALHES</div><h1>O extraordinário<br/>mora nos <em>detalhes.</em></h1><p>Um encontro entre forma, matéria e função. Descubra ferragens que dão personalidade aos espaços.</p><a className="primary-link" href="#colecoes">EXPLORE A INOVART <ArrowUpRight size={16}/></a><div className="hero-foot"><span>01 — 04</span><span className="scroll-hint"><ArrowDown size={14}/> ROLE PARA DESCOBRIR</span></div></div><div className="hero-visual"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-door"><div className="door-panel"/><div className="door-handle"><span/></div><div className="door-shadow"/></div><div className="visual-caption"><span>FORMA & FUNÇÃO</span><b>Uma nova perspectiva<br/>para cada ambiente.</b></div><div className="visual-index">I / 2026</div></div><div className="hero-bottom-line"/></section>
  <HandleExplorer />
  <section className="intro-strip" id="sobre"><span>MAIS DO QUE FERRAGENS.</span><p>Peças que completam projetos.<br/><em>Detalhes que contam histórias.</em></p><span className="strip-mark">INOVART®</span></section>
  <section className="section collections" id="colecoes"><div className="section-top"><div><div className="eyebrow"><span/> CURADORIA INOVART</div><h2>Peças com presença.<br/><em>Design com propósito.</em></h2></div><p>Uma seleção pensada para valorizar cada ambiente — da primeira impressão ao último detalhe.</p></div><div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.name}><div className="product-stage"><span className="product-number">0{i+1}</span><span className="product-tag">FICHA TÉCNICA</span><ProductShape index={i}/><span className="product-open" aria-hidden="true"><ArrowUpRight size={18}/></span></div><div className="product-info"><div><h3>{p.name}</h3><p className="product-dimensions">{p.dimensions}</p><p>{p.note}</p></div><span>↗</span></div></article>)}</div><div className="center-link"><a href="#categorias">DESCUBRA TODAS AS CATEGORIAS <ArrowRight size={15}/></a></div></section>
  <section className="category-section" id="categorias"><div className="category-heading"><div className="eyebrow"><span/> ENCONTRE O SEU ESTILO</div><h2>O detalhe certo<br/><em>faz toda diferença.</em></h2></div><div className="category-list">{categories.map(c=><a className="category-row" href="#colecoes" key={c.n}><span className="cat-number">{c.n}</span><span className={`cat-shape ${c.shape}`}><i/></span><span className="cat-name">{c.name}<small>{c.detail}</small></span><ArrowUpRight className="cat-arrow" size={22}/></a>)}</div></section>
  <section className="material-section" id="universo"><div className="material-image"><div className="material-geometry"><span/><i/><b/></div><div className="material-label">MATÉRIA • TEXTURA • LUZ</div></div><div className="material-copy"><div className="eyebrow"><span/> O UNIVERSO DOS ACABAMENTOS</div><h2>Não é apenas<br/>um acessório.<br/><em>É personalidade.</em></h2><p>O toque do metal. A sutileza de uma curva. O contraste entre superfícies. São escolhas pequenas que criam espaços memoráveis.</p><a className="text-link" href="#categorias">ENCONTRE SUA INSPIRAÇÃO <ArrowUpRight size={16}/></a></div></section>
  <section className="closing" ><div className="closing-kicker"><Sparkles size={15}/> CADA DETALHE TEM UMA HISTÓRIA</div><h2>Seu projeto merece<br/><em>um toque Inovart.</em></h2><a href="#colecoes" className="closing-button">COMECE A DESCOBRIR <ArrowUpRight size={17}/></a><div className="closing-watermark">INOVART</div></section>
  <footer className="footer"><div className="footer-main"><Mark/><p>Design, qualidade e personalidade<br/>em cada detalhe.</p><div className="footer-nav"><a href="#colecoes">Coleções</a><a href="#categorias">Categorias</a><a href="#universo">Inspiração</a><a href="#sobre">Sobre a Inovart</a></div><div className="footer-contact"><span>VAMOS CONVERSAR?</span><a href="mailto:contato@inovart.com.br">Fale com a nossa equipe <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>© 2026 INOVART. TODOS OS DIREITOS RESERVADOS.</span><span>FEITO PARA VALORIZAR CADA DETALHE.</span><a href="https://criardigital.com.br" target="_blank" rel="noreferrer">CRIADO POR <b>CRIAR DIGITAL</b></a></div></footer>
 </main>
}
