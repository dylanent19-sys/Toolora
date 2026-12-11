
'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase-browser';

type Review = {
  id: string;
  reviewer_name: string | null;
  rating: number;
  review_text: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  tools: {
    name: string;
  } | null;
};

export default function ReviewModeration({
  initialReviews,
}: {
  initialReviews: Review[];
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function updateStatus(id: string, status: 'approved' | 'rejected') {
    setLoadingId(id);
    setMessage('');

    const { error } = await supabaseBrowser
      .from('tool_reviews')
      .update({ status })
      .eq('id', id);

    setLoadingId(null);

    if (error) {
      setMessage('Could not update the review. Please try again.');
      return;
    }

    setReviews(current =>
      current.map(review =>
        review.id === id ? { ...review, status } : review
      )
    );
  }

  async function deleteReview(id: string) {
    if (!window.confirm('Permanently delete this review?')) return;

    setLoadingId(id);
    setMessage('');

    const { error } = await supabaseBrowser
      .from('tool_reviews')
      .delete()
      .eq('id', id);

    setLoadingId(null);

    if (error) {
      setMessage('Could not delete the review. Please try again.');
      return;
    }

    setReviews(current => current.filter(review => review.id !== id));
  }

  return (
    <section style={{ marginTop: '40px' }}>
      <h2>Review Moderation</h2>

      <p style={{ color: '#aaa', marginTop: '8px' }}>
        {reviews.filter(review => review.status === 'pending').length} pending ·{' '}
        {reviews.filter(review => review.status === 'approved').length} approved ·{' '}
        {reviews.filter(review => review.status === 'rejected').length} rejected
      </p>

      {message && (
        <p role="status" style={{ color: '#fbbf24', marginTop: '15px' }}>
          {message}
        </p>
      )}

      <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
        {reviews.length === 0 && (
          <p style={{ color: '#aaa' }}>No reviews have been submitted yet.</p>
        )}

        {reviews.map(review => (
          <article
            key={review.id}
            style={{
              background: '#181824',
              border: '1px solid #303044',
              borderRadius: '12px',
              padding: '20px',
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}>
              <strong>{review.tools?.name || 'Unknown tool'}</strong>
              <span style={{
                color:
                  review.status === 'approved'
                    ? '#4ade80'
                    : review.status === 'rejected'
                    ? '#f87171'
                    : '#fbbf24',
              }}>
                {review.status.toUpperCase()}
              </span>
            </div>

            <p style={{ color: '#f5b942', marginTop: '12px' }}>
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </p>

            <strong style={{ display: 'block', marginTop: '10px' }}>
              {review.reviewer_name || 'Anonymous'}
            </strong>

            <p style={{ color: '#ddd', lineHeight: 1.7, marginTop: '8px' }}>
              {review.review_text}
            </p>

            <small style={{ color: '#888', display: 'block', marginTop: '10px' }}>
              {new Date(review.created_at).toLocaleString()}
            </small>

            <div style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              marginTop: '18px',
            }}>
              {review.status !== 'approved' && (
                <button
                  onClick={() => updateStatus(review.id, 'approved')}
                  disabled={loadingId === review.id}
                  style={{
                    background: '#15803d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '7px',
                    padding: '10px 15px',
                    cursor: 'pointer',
                  }}
                >
                  Approve
                </button>
              )}

              {review.status !== 'rejected' && (
                <button
                  onClick={() => updateStatus(review.id, 'rejected')}
                  disabled={loadingId === review.id}
                  style={{
                    background: '#b91c1c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '7px',
                    padding: '10px 15px',
                    cursor: 'pointer',
                  }}
                >
                  Reject
                </button>
              )}

              <button
                onClick={() => deleteReview(review.id)}
                disabled={loadingId === review.id}
                style={{
                  background: '#374151',
                  color: 'white',
                  border: 'none',
                  borderRadius: '7px',
                  padding: '10px 15px',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
            }
