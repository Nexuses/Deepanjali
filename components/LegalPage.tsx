import type { ReactNode } from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  effective?: string;
  intro?: string;
  sections: LegalSection[];
  footerNote?: ReactNode;
};

export default function LegalPage({
  eyebrow,
  title,
  updated,
  effective,
  intro,
  sections,
  footerNote,
}: LegalPageProps) {
  return (
    <main className="page legal-page">
      <section className="legal-hero" aria-label={title}>
        <Navbar />
        <div className="legal-hero__rule" aria-hidden="true" />
        <div className="legal-hero__content">
          <p className="legal-hero__eyebrow">{eyebrow}</p>
          <h1 className="legal-hero__title">{title}</h1>
          <p className="legal-hero__meta">
            Dipanjali Gold Trading
            {effective ? `  |  Effective Date: ${effective}` : null}
            {`  |  Last Updated: ${updated}`}
          </p>
          {intro ? <p className="legal-hero__intro">{intro}</p> : null}
        </div>
      </section>

      <section className="legal-body" aria-label={`${title} content`}>
        <div className="legal-body__inner">
          {sections.map((section) => (
            <article key={section.title} className="legal-section">
              <h2 className="legal-section__title">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="legal-section__text">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="legal-section__list">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}

          <div className="legal-body__nav">
            {footerNote ?? (
              <p>
                Questions about this policy?{' '}
                <Link href="/contact">Contact our desk</Link>.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
