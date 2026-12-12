
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowUpRight,
  Sparkles,
  Menu,
  X,
  SlidersHorizontal,
  Zap,
  ShieldCheck,
  Globe2,
  GitCompareArrows,
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import { categories, type Tool } from '@/lib/tools';
import ToolImage from '@/components/ToolImage';
function ToolCard({
  tool,
  selected,
  onToggle,
  selectionLimitReached,
}: {
  tool: Tool;
  selected: boolean;
  onToggle: () => void;
  selectionLimitReached: boolean;
}) {
  return (
    <article className="tool-card">
      <div className="card-top">
        <div className="tool-icon">
  <ToolImage
    src={tool.imageUrl}
    alt={`${tool.name} logo`}
    fallback={tool.name}
    className="tool-card-image"
  />
</div>
        <span className={`price ${tool.pricing.toLowerCase()}`}>
          {tool.pricing}
        </span>
      </div>

      <div className="card-copy">
        <h3>{tool.name}</h3>
        <p>{tool.tagline}</p>
      </div>

      <div className="card-meta">
        <span>{tool.category}</span>
        <Link href={`/tools/${tool.slug}`} className="card-link">
          View tool <ArrowUpRight size={15} />
        </Link>
      </div>

      <button
        type="button"
        onClick={onToggle}
        disabled={!selected && selectionLimitReached}
        aria-pressed={selected}
        style={{
          width: '100%',
          marginTop: '16px',
          padding: '10px 12px',
          borderRadius: '9px',
          border: selected
            ? '1px solid #8b5cf6'
            : '1px solid var(--border, #333)',
          background: selected ? 'rgba(139, 92, 246, 0.14)' : 'transparent',
          color: selected ? '#a78bfa' : 'inherit',
          cursor: !selected && selectionLimitReached ? 'not-allowed' : 'pointer',
          opacity: !selected && selectionLimitReached ? 0.45 : 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontWeight: 600,
        }}
      >
        {selected ? <Check size={16} /> : <Plus size={16} />}
        {selected ? 'Added to comparison' : 'Add to comparison'}
      </button>
    </article>
  );
}

export default function TooloraApp({ tools }: { tools: Tool[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [pricing, setPricing] = useState('All');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const filtered = useMemo(
    () =>
      tools.filter((t) => {
        const text =
          `${t.name} ${t.tagline} ${t.category} ${t.tags.join(' ')}`.toLowerCase();

        return (
          text.includes(query.toLowerCase()) &&
          (category === 'All' || t.category === category) &&
          (pricing === 'All' || t.pricing === pricing)
        );
      }),
    [tools, query, category, pricing]
  );

  const selectedTools = useMemo(
    () => tools.filter((tool) => selectedSlugs.includes(tool.slug)),
    [tools, selectedSlugs]
  );

  const toggleComparison = (slug: string) => {
    setSelectedSlugs((current) => {
      if (current.includes(slug)) {
        return current.filter((item) => item !== slug);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, slug];
    });
  };

  const clearComparison = () => setSelectedSlugs([]);

  return (
    <main>
      <header className="site-header">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Sparkles size={19} />
          </span>
          toolora<span>ai</span>
        </Link>

        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          <a href="#explore" onClick={() => setMobileOpen(false)}>
            Explore tools
          </a>
          <a href="#categories" onClick={() => setMobileOpen(false)}>
            Categories
          </a>
          <a href="#about" onClick={() => setMobileOpen(false)}>
            About
          </a>
          <Link href="/admin" onClick={() => setMobileOpen(false)}>
            Admin
          </Link>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

        <a className="header-cta" href="#explore">
          Explore directory <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero">
        <div className="hero-glow" />
        <div className="eyebrow">
          <span className="pulse" /> YOUR GUIDE TO ARTIFICIAL INTELLIGENCE
        </div>

        <h1>
          Find the right AI tool
          <br />
          <span>for what you do.</span>
        </h1>

        <p className="hero-sub">
          Explore useful AI tools for work, creativity and everyday life.
          Compare options, discover new favorites and get more done.
        </p>

        <div className="hero-search">
          <Search size={20} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools, tasks or categories..."
          />
          <a href="#explore">Search</a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>{tools.length}+</strong>
            <span>Tools to explore</span>
          </div>
          <i />
          <div>
            <strong>9</strong>
            <span>Categories</span>
          </div>
          <i />
          <div>
            <strong>Worldwide</strong>
            <span>Open directory</span>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div>
          <Zap size={17} /> Curated discoveries
        </div>
        <div>
          <ShieldCheck size={17} /> Clear pricing labels
        </div>
        <div>
          <Globe2 size={17} /> Tools from around the world
        </div>
      </section>

      <section className="directory section-wrap" id="explore">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE DIRECTORY</div>
            <h2>Explore AI tools</h2>
            <p>Find tools that match your workflow and budget.</p>
          </div>
          <span className="result-count">{filtered.length} results</span>
        </div>

        <div className="filter-bar">
          <div className="category-scroll" id="categories">
            {categories.map((c) => (
              <button
                key={c}
                className={category === c ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="pricing-filter">
            <SlidersHorizontal size={15} />
            <select
              value={pricing}
              onChange={(e) => setPricing(e.target.value)}
            >
              <option>All</option>
              <option>Free</option>
              <option>Freemium</option>
              <option>Paid</option>
            </select>
          </label>
        </div>

        {filtered.length ? (
          <div className="tool-grid">
            {filtered.map((t) => (
              <ToolCard
                key={t.slug}
                tool={t}
                selected={selectedSlugs.includes(t.slug)}
                onToggle={() => toggleComparison(t.slug)}
                selectionLimitReached={selectedSlugs.length >= 3}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} />
            <h3>No tools found</h3>
            <p>Try another search or clear your filters.</p>
            <button
              className="outline-btn"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setPricing('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section
        className="section-wrap"
        id="comparison"
        style={{ paddingTop: '45px', paddingBottom: '55px' }}
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow">MAKE A SMARTER CHOICE</div>
            <h2>Compare AI tools</h2>
            <p>
              Select two or three tools above to compare their details side by
              side.
            </p>
          </div>
          <GitCompareArrows size={28} />
        </div>

        <div
          style={{
            padding: '18px',
            border: '1px solid var(--border, #333)',
            borderRadius: '14px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <strong>{selectedTools.length} of 3 tools selected</strong>
            <p style={{ margin: '5px 0 0', opacity: 0.7 }}>
              {selectedTools.length < 2
                ? 'Choose at least two tools to start comparing.'
                : 'Your comparison is ready.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={clearComparison}
              disabled={selectedTools.length === 0}
              style={{
                padding: '10px 14px',
                borderRadius: '9px',
                border: '1px solid var(--border, #444)',
                background: 'transparent',
                color: 'inherit',
                cursor: selectedTools.length === 0 ? 'not-allowed' : 'pointer',
                opacity: selectedTools.length === 0 ? 0.45 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
              }}
            >
              <Trash2 size={15} /> Clear selection
            </button>

            <a
              href="#comparison-table"
              aria-disabled={selectedTools.length < 2}
              onClick={(e) => {
                if (selectedTools.length < 2) e.preventDefault();
              }}
              style={{
                padding: '10px 14px',
                borderRadius: '9px',
                background: selectedTools.length >= 2 ? '#7c3aed' : '#555',
                color: '#fff',
                textDecoration: 'none',
                pointerEvents: selectedTools.length < 2 ? 'none' : 'auto',
                opacity: selectedTools.length < 2 ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
              }}
            >
              <GitCompareArrows size={16} /> Compare now
            </a>
          </div>
        </div>

        {selectedTools.length >= 2 && (
          <div
            id="comparison-table"
            style={{
              overflowX: 'auto',
              border: '1px solid var(--border, #333)',
              borderRadius: '14px',
            }}
          >
            <table
              style={{
                width: '100%',
                minWidth: '580px',
                borderCollapse: 'collapse',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      padding: '16px',
                      borderBottom: '1px solid var(--border, #333)',
                    }}
                  >
                    Comparison
                  </th>
                  {selectedTools.map((tool) => (
                    <th
                      key={tool.slug}
                      style={{
                        padding: '16px',
                        borderBottom: '1px solid var(--border, #333)',
                      }}
                    >
                      {tool.name}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {[
                  {
                    label: 'Category',
                    value: (tool: Tool) => tool.category,
                  },
                  {
                    label: 'Pricing',
                    value: (tool: Tool) => tool.pricing,
                  },
                  {
                    label: 'Overview',
                    value: (tool: Tool) => tool.tagline,
                  },
                  {
                    label: 'Features and tags',
                    value: (tool: Tool) =>
                      tool.tags.length ? tool.tags.join(', ') : 'Not listed',
                  },
                ].map((row) => (
                  <tr key={row.label}>
                    <th
                      style={{
                        padding: '16px',
                        borderBottom: '1px solid var(--border, #333)',
                        minWidth: '130px',
                      }}
                    >
                      {row.label}
                    </th>
                    {selectedTools.map((tool) => (
                      <td
                        key={tool.slug}
                        style={{
                          padding: '16px',
                          borderBottom: '1px solid var(--border, #333)',
                          minWidth: '170px',
                          verticalAlign: 'top',
                          lineHeight: 1.6,
                        }}
                      >
                        {row.value(tool)}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <th style={{ padding: '16px' }}>More information</th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} style={{ padding: '16px' }}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="card-link"
                      >
                        View tool details <ArrowUpRight size={15} />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="callout section-wrap" id="about">
        <div className="callout-icon">
          <Sparkles size={24} />
        </div>
        <div>
          <div className="eyebrow">DISCOVER MORE. DO MORE.</div>
          <h2>Your next favorite tool is out there.</h2>
          <p>
            Toolora AI makes it easier to discover technology that helps you
            create, learn and work smarter.
          </p>
        </div>
        <a href="#explore" className="primary-btn">
          Browse the directory <ArrowUpRight size={16} />
        </a>
      </section>

      <footer className="footer">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Sparkles size={17} />
          </span>
          toolora<span>ai</span>
        </Link>

        <p>Discover tools. Unlock possibilities.</p>

        <div>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/disclosure">Affiliate Disclosure</Link>
          <Link href="/admin">Admin</Link>
        </div>

        <small>
          © {new Date().getFullYear()} Toolora AI. Tool details and pricing may
          change; check each provider&apos;s website.
        </small>
      </footer>
    </main>
  );
      }
