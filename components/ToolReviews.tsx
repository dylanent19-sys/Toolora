
'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase-browser';

type Review = {
  id: string;
  reviewer_name: string | null;
  rating: number;
  review_text: string;
  created_at: string;
};

export default function ToolReviews({
  toolId,
  initialReviews,
}: {
  toolId: string;
  initialReviews: Review[];
}) {
  const [reviews] = useState(initialReviews);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      : 0;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    if (reviewText.trim().length < 10) {
      setMessage('Please write at least 10 characters in your review.');
      return;
    }

    if (reviewText.trim().length > 1000) {
      setMessage('Your review must be 1,000 characters or fewer.');
      return;
    }

    if (name.trim().length > 60) {
      setMessage('Your name must be 60 characters or fewer.');
      return;
    }

    setSubmitting(true);

    const { error } = await supabaseBrowser
      .from('tool_reviews')
      .insert({
        tool_id: toolId,
        reviewer_name: name.trim() || null,
        rating,
        review_text: reviewText.trim(),
        status: 'pending',
      });

    setSubmitting(false);

    if (error) {
      setMessage('Sorry, your review could not be submitted. Please try again.');
      return;
    }

    setName('');
    setRating(5);
    setReviewText('');
    setMessage('Thank you! Your review has been submitted for approval.');
  }

  return (
    <section style={{ marginTop: '55px' }} id="reviews">
      <h2>Ratings and Reviews</h2>

      <p style={{ marginTop: '10px' }}>
        {reviews.length > 0
          ? `${averageRating.toFixed(1)} out of 5 stars · ${reviews.length} approved ${
              reviews.length === 1 ? 'review' : 'reviews'
            }`
          : 'Be the first to review this tool.'}
      </p>

      {reviews.length > 0 && (
        <div style={{ marginTop: '24px' }}>
          {reviews.map((review) => (
            <article
              key={review.id}
              style={{
                padding: '20px 0',
                borderBottom: '1px solid var(--border, #333)',
              }}
            >
              <div style={{ display: 'flex', gap: '4px', color: '#f5b942' }}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill={index < review.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>

              <strong style={{ display: 'block', marginTop: '10px' }}>
                {review.reviewer_name || 'Anonymous'}
              </strong>

              <p style={{ marginTop: '8px', lineHeight: 1.7 }}>
                {review.review_text}
              </p>

              <small style={{ opacity: 0.65 }}>
                {new Date(review.created_at).toLocaleDateString()}
              </small>
            </article>
          ))}
        </div>
      )}

      <div style={{ marginTop: '35px' }}>
        <h3>Write a Review</h3>
        <p style={{ marginTop: '8px' }}>
          Share your experience to help others choose the right tool.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'grid',
            gap: '16px',
            marginTop: '20px',
            maxWidth: '600px',
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              Your rating
            </label>

            <div style={{ display: 'flex', gap: '8px' }}>
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    aria-pressed={rating === value}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: '3px',
                      cursor: 'pointer',
                      color: value <= rating ? '#f5b942' : '#888',
                    }}
                  >
                    <Star
                      size={28}
                      fill={value <= rating ? 'currentColor' : 'none'}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="reviewer-name"
              style={{ display: 'block', marginBottom: '8px' }}
            >
              Your name (optional)
            </label>
            <input
              id="reviewer-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              placeholder="Enter your name"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--border, #444)',
                background: 'transparent',
                color: 'inherit',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="review-text"
              style={{ display: 'block', marginBottom: '8px' }}
            >
              Your review
            </label>
            <textarea
              id="review-text"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              minLength={10}
              maxLength={1000}
              required
              rows={5}
              placeholder="Tell others about your experience with this AI tool..."
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--border, #444)',
                background: 'transparent',
                color: 'inherit',
                resize: 'vertical',
              }}
            />
            <small style={{ opacity: 0.65 }}>
              {reviewText.length}/1000 characters
            </small>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="primary-btn"
            style={{
              border: 'none',
              cursor: submitting ? 'wait' : 'pointer',
              justifyContent: 'center',
              opacity: submitting ? 0.6 : 1,
            }}
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>

          {message && (
            <p role="status" aria-live="polite">
              {message}
            </p>
          )}
        </form>

        <p style={{ fontSize: '13px', marginTop: '16px', opacity: 0.7 }}>
          Reviews are checked before being published. Please share honest and
          respectful feedback.
        </p>
      </div>
    </section>
  );
                }
