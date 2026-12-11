'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight, Sparkles, Menu, X, SlidersHorizontal, ExternalLink, Zap, ShieldCheck, Globe2 } from 'lucide-react';
import { categories, type Tool } from '@/lib/tools';

function ToolCard({ tool }: { tool: Tool }) {
  return <article className="tool-card">
    <div className="card-top"><div className="tool-icon">{tool.name.slice(0,1)}</div><span className={`price ${tool.pricing.toLowerCase()}`}>{tool.pricing}</span></div>
    <div className="card-copy"><h3>{tool.name}</h3><p>{tool.tagline}</p></div>
    <div className="card-meta"><span>{tool.category}</span><Link href={`/tools/${tool.slug}`} className="card-link">View tool <ArrowUpRight size={15}/></Link></div>
  </article>;
}

export default function TooloraApp({ tools }: { tools: Tool[] }) {
  const [query,setQuery] = useState(''); const [category,setCategory] = useState('All'); const [pricing,setPricing] = useState('All'); const [mobileOpen,setMobileOpen] = useState(false);
  const filtered = useMemo(() => tools.filter(t => {
    const text = `${t.name} ${t.tagline} ${t.category} ${t.tags.join(' ')}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (category === 'All' || t.category === category) && (pricing === 'All' || t.pricing === pricing);
  }),[query,category,pricing]);
  return <main>
    <header className="site-header"><Link href="/" className="brand"><span className="brand-mark"><Sparkles size={19}/></span>toolora<span>ai</span></Link>
      <nav className={mobileOpen?'nav open':'nav'}><a href="#explore" onClick={()=>setMobileOpen(false)}>Explore tools</a><a href="#categories" onClick={()=>setMobileOpen(false)}>Categories</a><a href="#about" onClick={()=>setMobileOpen(false)}>About</a><Link href="/admin" onClick={()=>setMobileOpen(false)}>Admin</Link></nav>
      <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
      <a className="header-cta" href="#explore">Explore directory <ArrowUpRight size={15}/></a>
    </header>
    <section className="hero"><div className="hero-glow"/><div className="eyebrow"><span className="pulse"/> YOUR GUIDE TO ARTIFICIAL INTELLIGENCE</div><h1>Find the right AI tool<br/><span>for what you do.</span></h1><p className="hero-sub">Explore useful AI tools for work, creativity and everyday life. Compare options, discover new favorites and get more done.</p>
      <div className="hero-search"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search AI tools, tasks or categories..."/><a href="#explore">Search</a></div>
      <div className="hero-stats"><div><strong>{tools.length}+</strong><span>Tools to explore</span></div><i/><div><strong>9</strong><span>Categories</span></div><i/><div><strong>Worldwide</strong><span>Open directory</span></div></div>
    </section>
    <section className="trust-strip"><div><Zap size={17}/> Curated discoveries</div><div><ShieldCheck size={17}/> Clear pricing labels</div><div><Globe2 size={17}/> Tools from around the world</div>
    
<section className="section-wrap" id="browse-categories">
  <div className="section-heading">
    <div>
      <div className="eyebrow">BROWSE BY CATEGORY</div>
      <h2>Explore AI categories</h2>
      <p>Find the right AI tools for your needs.</p>
    </div>
  </div>

  <div className="tool-grid">
    {[
      { name: 'Productivity', slug: 'ai-productivity', description: 'Work smarter and save time.' },
      { name: 'Writing', slug: 'ai-writing', description: 'Create better written content.' },
      { name: 'Image Generation', slug: 'ai-image', description: 'Turn ideas into AI images.' },
      { name: 'Video', slug: 'ai-video', description: 'Create videos with AI.' },
      { name: 'Audio', slug: 'audio', description: 'Explore AI audio tools.' },
      { name: 'Design', slug: 'design', description: 'Create graphics and designs.' },
      { name: 'Marketing', slug: 'marketing', description: 'Discover marketing tools.' },
      { name: 'Research', slug: 'research', description: 'Explore information with AI.' },
    ].map((category) => (
      <article className="tool-card" key={category.slug}>
        <div className="card-copy">
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </div>
        <div className="card-meta">
          <span>Explore category</span>
          <Link href={`/categories/${category.slug}`} className="card-link">
            View tools <ArrowUpRight size={15} />
          </Link>
        </div>
      </article>
    ))}
  </div>
</section>
</section>
    <section className="directory section-wrap" id="explore"><div className="section-heading"><div><div className="eyebrow">THE DIRECTORY</div><h2>Explore AI tools</h2><p>Find tools that match your workflow and budget.</p></div><span className="result-count">{filtered.length} results</span></div>
      <div className="filter-bar"><div className="category-scroll" id="categories">{categories.map(c=><button key={c} className={category===c?'filter-chip active':'filter-chip'} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="pricing-filter"><SlidersHorizontal size={15}/><select value={pricing} onChange={e=>setPricing(e.target.value)}><option>All</option><option>Free</option><option>Freemium</option><option>Paid</option></select></label></div>
      {filtered.length ? <div className="tool-grid">{filtered.map(t=><ToolCard key={t.slug} tool={t}/>)}</div> : <div className="empty-state"><Search size={28}/><h3>No tools found</h3><p>Try another search or clear your filters.</p><button className="outline-btn" onClick={()=>{setQuery('');setCategory('All');setPricing('All')}}>Clear filters</button></div>}
    </section>
    <section className="callout section-wrap" id="about"><div className="callout-icon"><Sparkles size={24}/></div><div><div className="eyebrow">DISCOVER MORE. DO MORE.</div><h2>Your next favorite tool is out there.</h2><p>Toolora AI makes it easier to discover technology that helps you create, learn and work smarter.</p></div><a href="#explore" className="primary-btn">Browse the directory <ArrowUpRight size={16}/></a></section>
    <footer className="footer"><Link href="/" className="brand"><span className="brand-mark"><Sparkles size={17}/></span>toolora<span>ai</span></Link><p>Discover tools. Unlock possibilities.</p><div><Link href="/privacy">Privacy</Link><Link href="/disclosure">Affiliate disclosure</Link><Link href="/admin">Admin</Link></div><small>© {new Date().getFullYear()} Toolora AI. Tool details and pricing may change; check each provider's website.</small></footer>
  </main>;
}
