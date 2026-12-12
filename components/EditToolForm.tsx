
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Tool = {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  description: string | null;
  category: string;
  pricing: string;
  website: string;
  image_url: string | null;
  affiliate_url: string | null;
  affiliate_program: string | null;
  tags: string[] | null;
  featured: boolean;
  published: boolean;
};

export default function EditToolForm({ tool }: { tool: Tool }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [published, setPublished] = useState(tool.published);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: tool.name,
    slug: tool.slug,
    tagline: tool.tagline ?? '',
    description: tool.description ?? '',
    category: tool.category,
    pricing: tool.pricing,
    website: tool.website,
    image_url: tool.image_url ?? '',
    affiliate_url: tool.affiliate_url ?? '',
    affiliate_program: tool.affiliate_program ?? '',
    tags: (tool.tags ?? []).join(', '),
    featured: tool.featured,
    published: tool.published,
  });

  function updateField(name: string, value: string | boolean) {
    setForm(current => ({ ...current, [name]: value }));
  }

  async function handlePublishToggle() {
    setStatusLoading(true);
    setError('');
    setMessage('');

    try {
      const nextStatus = !published;

      const response = await fetch('/api/admin/tools', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: tool.id,
          published: nextStatus,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not change publishing status.');
      }

      setPublished(nextStatus);
      setForm(current => ({ ...current, published: nextStatus }));
      setMessage(nextStatus ? 'Tool published successfully!' : 'Tool unpublished successfully!');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setStatusLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch('/api/admin/tools', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          published,
          id: tool.id,
          tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not update the tool.');
      }

      setMessage('Tool updated successfully!');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    padding: '11px',
    marginTop: '7px',
    marginBottom: '15px',
    borderRadius: '7px',
    border: '1px solid #39394a',
    background: '#09090f',
    color: 'white',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ marginTop: '12px' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          padding: '9px 16px',
          borderRadius: '7px',
          border: '1px solid #8b5cf6',
          background: 'transparent',
          color: '#c4b5fd',
          cursor: 'pointer',
          marginRight: '8px',
        }}
      >
        {open ? 'Close editor' : 'Edit'}
      </button>

      <button
        type="button"
        onClick={handlePublishToggle}
        disabled={statusLoading}
        style={{
          padding: '9px 16px',
          borderRadius: '7px',
          border: 'none',
          background: published ? '#991b1b' : '#15803d',
          color: 'white',
          cursor: statusLoading ? 'not-allowed' : 'pointer',
          opacity: statusLoading ? 0.7 : 1,
        }}
      >
        {statusLoading
          ? 'Updating...'
          : published
            ? 'Unpublish'
            : 'Publish'}
      </button>

      {open && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: '15px',
            padding: '20px',
            background: '#10101a',
            border: '1px solid #39394a',
            borderRadius: '10px',
          }}
        >
          <h3>Edit {tool.name}</h3>

          <label>Tool name *</label>
          <input
            style={inputStyle}
            value={form.name}
            onChange={e => updateField('name', e.target.value)}
            required
          />

          <label>URL slug *</label>
          <input
            style={inputStyle}
            value={form.slug}
            onChange={e => updateField('slug', e.target.value)}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            required
          />

          <label>Short tagline</label>
          <input
            style={inputStyle}
            value={form.tagline}
            onChange={e => updateField('tagline', e.target.value)}
          />

          <label>Description</label>
          <textarea
            style={{ ...inputStyle, minHeight: '90px' }}
            value={form.description}
            onChange={e => updateField('description', e.target.value)}
          />

          <label>Category *</label>
          <input
            style={inputStyle}
            value={form.category}
            onChange={e => updateField('category', e.target.value)}
            required
          />

          <label>Pricing *</label>
          <select
            style={inputStyle}
            value={form.pricing}
            onChange={e => updateField('pricing', e.target.value)}
          >
            <option value="Free">Free</option>
            <option value="Freemium">Freemium</option>
            <option value="Paid">Paid</option>
          </select>

          <label>Official website *</label>
          <input
            style={inputStyle}
            type="url"
            value={form.website}
            onChange={e => updateField('website', e.target.value)}
            required
          />

          <label>Tool image URL</label>
          <input
            style={inputStyle}
            type="url"
            placeholder="https://example.com/tool-logo.png"
            value={form.image_url}
            onChange={e => updateField('image_url', e.target.value)}
          />
          <small style={{ display: 'block', marginTop: '-10px', marginBottom: '15px', opacity: 0.7 }}>
            Paste a direct image URL. Leave blank if no image is available.
          </small>

          <label>Affiliate URL</label>
          <input
            style={inputStyle}
            type="url"
            value={form.affiliate_url}
            onChange={e => updateField('affiliate_url', e.target.value)}
          />

          <label>Affiliate program</label>
          <input
            style={inputStyle}
            value={form.affiliate_program}
            onChange={e => updateField('affiliate_program', e.target.value)}
          />

          <label>Tags (separate with commas)</label>
          <input
            style={inputStyle}
            value={form.tags}
            onChange={e => updateField('tags', e.target.value)}
          />

          <p>
            <label>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={e => updateField('featured', e.target.checked)}
              /> Mark as featured
            </label>
          </p>

          <p>
            <label>
              <input
                type="checkbox"
                checked={published}
                onChange={e => {
                  setPublished(e.target.checked);
                  updateField('published', e.target.checked);
                }}
              /> Published
            </label>
          </p>

          {message && <p style={{ color: '#4ade80' }}>{message}</p>}
          {error && <p style={{ color: '#ff7777' }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '13px',
              border: 'none',
              borderRadius: '7px',
              background: '#8b5cf6',
              color: 'white',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            {loading ? 'Updating...' : 'Save Changes'}
          </button>
        </form>
      )}
    </div>
  );
                                         }
