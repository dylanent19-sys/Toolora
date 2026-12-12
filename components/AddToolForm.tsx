
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddToolForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const initialForm = {
    name: '',
    slug: '',
    tagline: '',
    description: '',
    category: '',
    pricing: 'Freemium',
    website: '',
    image_url: '',
    affiliate_url: '',
    affiliate_program: '',
    tags: '',
    featured: false,
    published: true,
  };

  const [form, setForm] = useState(initialForm);

  function updateField(name: string, value: string | boolean) {
    setForm(current => ({ ...current, [name]: value }));
  }

  function updateName(value: string) {
    setForm(current => ({
      ...current,
      name: value,
      slug: value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/admin/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not save the tool.');
      }

      setMessage(`${result.tool.name} was added successfully!`);
      setForm(initialForm);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px',
    marginTop: '7px',
    marginBottom: '17px',
    borderRadius: '8px',
    border: '1px solid #39394a',
    background: '#09090f',
    color: 'white',
    boxSizing: 'border-box',
  };

  return (
    <section
      style={{
        background: '#181824',
        border: '1px solid #303044',
        borderRadius: '12px',
        marginTop: '35px',
        overflow: 'hidden',
      }}
    >
      <details>
        <summary
          style={{
            padding: '24px',
            cursor: 'pointer',
            fontSize: '20px',
            fontWeight: 'bold',
            listStylePosition: 'inside',
          }}
        >
          Add a New AI Tool
          <span
            style={{
              display: 'block',
              color: '#aaa',
              fontSize: '14px',
              fontWeight: 'normal',
              marginTop: '8px',
            }}
          >
            Click here to open or close the tool submission form.
          </span>
        </summary>

        <div style={{ padding: '0 24px 24px' }}>
          <p style={{ color: '#aaa' }}>
            Enter the details below to add a tool to your directory.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Tool name *</label>
            <input
              style={inputStyle}
              value={form.name}
              onChange={e => updateName(e.target.value)}
              required
              placeholder="e.g. ChatGPT"
            />

            <label>URL slug *</label>
            <input
              style={inputStyle}
              value={form.slug}
              onChange={e => updateField('slug', e.target.value)}
              required
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              placeholder="e.g. chatgpt"
            />

            <label>Short tagline</label>
            <input
              style={inputStyle}
              value={form.tagline}
              onChange={e => updateField('tagline', e.target.value)}
              placeholder="What does this tool do?"
            />

            <label>Description</label>
            <textarea
              style={{ ...inputStyle, minHeight: '100px' }}
              value={form.description}
              onChange={e => updateField('description', e.target.value)}
              placeholder="Describe the tool and its main features..."
            />

            <label>Category *</label>
            <input
              style={inputStyle}
              value={form.category}
              onChange={e => updateField('category', e.target.value)}
              required
              placeholder="e.g. Writing, Image Generation, Video"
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
              placeholder="https://example.com"
            />

            <label>Tool image URL (optional)</label>
            <input
              style={inputStyle}
              type="url"
              value={form.image_url}
              onChange={e => updateField('image_url', e.target.value)}
              placeholder="https://example.com/tool-logo.png"
            />
            <p style={{ color: '#aaa', fontSize: '13px', marginTop: '-10px', marginBottom: '17px' }}>
              Add a direct HTTPS image link for the tool's logo or image.
            </p>

            <label>Affiliate URL (optional)</label>
            <input
              style={inputStyle}
              type="url"
              value={form.affiliate_url}
              onChange={e => updateField('affiliate_url', e.target.value)}
              placeholder="Your approved affiliate link"
            />

            <label>Affiliate program (optional)</label>
            <input
              style={inputStyle}
              value={form.affiliate_program}
              onChange={e => updateField('affiliate_program', e.target.value)}
              placeholder="e.g. Official partner program"
            />

            <label>Tags (separate with commas)</label>
            <input
              style={inputStyle}
              value={form.tags}
              onChange={e => updateField('tags', e.target.value)}
              placeholder="AI, writing, productivity"
            />

            <div style={{ marginBottom: '15px' }}>
              <label>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={e => updateField('featured', e.target.checked)}
                />{' '}
                Mark as featured
              </label>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label>
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={e => updateField('published', e.target.checked)}
                />{' '}
                Publish immediately
              </label>
            </div>

            {message && (
              <p style={{ color: '#4ade80' }}>{message}</p>
            )}

            {error && (
              <p style={{ color: '#ff7777' }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px',
                border: 'none',
                borderRadius: '8px',
                background: '#8b5cf6',
                color: 'white',
                fontWeight: 'bold',
                cursor: loading ? 'wait' : 'pointer',
              }}
            >
              {loading ? 'Saving...' : 'Add Tool'}
            </button>
          </form>
        </div>
      </details>
    </section>
  );
}
