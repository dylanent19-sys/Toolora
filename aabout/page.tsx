
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Toolora AI | Discover the Right AI Tools',
  description:
    'Learn about Toolora AI, a directory helping individuals, creators and businesses discover and compare useful AI tools.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="legal-page">
      <Link href="/">← Toolora AI</Link>

      <h1>About Toolora AI</h1>

      <p>
        Welcome to Toolora AI, your destination for discovering and
        comparing artificial intelligence tools from around the world.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to make it easier for individuals, creators,
        entrepreneurs and businesses to find AI tools that help them
        work smarter, create better content and explore new possibilities.
      </p>

      <h2>What We Offer</h2>
      <p>
        Toolora AI brings together AI tools across different categories,
        including writing, productivity, image generation, video creation,
        audio, design, marketing and research.
      </p>
      <p>
        Visitors can explore tools, search by category, compare available
        options and visit the providers' websites to learn more.
      </p>

      <h2>How We Select Tools</h2>
      <p>
        We aim to present useful information about each listed tool,
        including its features, pricing information, potential benefits
        and limitations. Information may change as providers update
        their products, so visitors should confirm current details
        directly with the provider.
      </p>

      <h2>How Toolora AI Makes Money</h2>
      <p>
        Some links on Toolora AI may be affiliate links. This means we
        may earn a commission if a visitor purchases or subscribes
        through certain links, at no additional cost to the visitor.
      </p>
      <p>
        We may also display advertising in the future to support the
        operation and development of this website. Affiliate
        relationships do not guarantee that a tool is suitable for
        every visitor.
      </p>

      <h2>Our Commitment</h2>
      <p>
        We want to make discovering AI tools straightforward and
        informative. We aim to provide clear descriptions and useful
        comparisons while encouraging visitors to make their own
        informed decisions.
      </p>

      <h2>Contact Us</h2>
      <p>
        Have a question, suggestion or feedback? We would love to hear
        from you. Contact us at tooloraai69@gmail.com.
      </p>

      <p>
        <Link href="/privacy">Privacy Policy</Link>
        {' | '}
        <Link href="/disclosure">Affiliate Disclosure</Link>
      </p>
    </main>
  );
}
