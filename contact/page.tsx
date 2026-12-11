
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Toolora AI | Get in Touch',
  description:
    'Contact Toolora AI with questions, feedback, business enquiries, partnership opportunities or suggestions.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="legal-page">
      <Link href="/">← Toolora AI</Link>

      <h1>Contact Toolora AI</h1>

      <p>
        We'd love to hear from you. Whether you have a question,
        suggestion, partnership proposal or business enquiry,
        feel free to get in touch.
      </p>

      <h2>General Enquiries</h2>
      <p>
        For questions about Toolora AI, website information or
        suggestions, contact us by email.
      </p>

      <h2>Business and Partnership Enquiries</h2>
      <p>
        Are you an AI tool developer, company or affiliate
        partner interested in working with us? We'd be happy
        to hear about your proposal.
      </p>

      <h2>Corrections and Feedback</h2>
      <p>
        If you notice outdated information, an incorrect
        listing or a broken link, please let us know so we
        can review it.
      </p>

      <h2>Email Us</h2>
      <p>
        <a href="mailto: tooloraai@gmail.com">
          tooloraai69@gmail.com
        </a>
      </p>

      <p>
        We aim to respond to enquiries as soon as reasonably
        possible.
      </p>

      <p>
        <Link href="/about">About Us</Link>
        {' | '}
        <Link href="/privacy">Privacy Policy</Link>
        {' | '}
        <Link href="/disclosure">Affiliate Disclosure</Link>
      </p>
    </main>
  );
}
