import React from 'react';
import Container from '@/components/Container';
import Section from '@/components/Section';
import { footerDetails } from '@/data/footer';
import { apps } from '@/data/apps';

const LAST_UPDATED = 'November 18, 2025';

const PrivacyPage: React.FC = () => {
  return (
    <Container>
      <Section id="privacy" title="Privacy & Data Practices" description="Normad Apps — clear, privacy-first design">
        <div className="prose dark:prose-invert max-w-none">
          <header>
            <h1>Normad Apps Privacy Policy</h1>
            <p className="text-sm text-foreground-accent">Last updated: {LAST_UPDATED}</p>
          </header>

          <nav>
            <h2>Table of contents</h2>
            <ol>
              <li><a href="#summary">Summary</a></li>
              <li><a href="#data-we-collect">Data we collect</a></li>
              <li><a href="#how-we-use">How we use data</a></li>
              <li><a href="#legal-basis">Legal basis (GDPR)</a></li>
              <li><a href="#third-parties">Third-party services</a></li>
              <li><a href="#data-retention">Data retention</a></li>
              <li><a href="#your-rights">Your rights</a></li>
              <li><a href="#apps">Normad apps (family)</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <section id="summary">
            <h2>Summary</h2>
            <p>
              Normad Apps is a small suite of focused, privacy-first applications designed to run well on-device. We
              only collect the minimum information required to deliver and improve features. We do not sell personal
              information, and we provide users with clear controls over optional analytics and diagnostics.
            </p>
          </section>

          <section id="data-we-collect">
            <h2>Data we collect</h2>
            <p>Depending on your use of our apps, we may collect:</p>
            <ul>
              <li><strong>Identifiers</strong> — email address, phone number (only if you opt-in to receive links or support).</li>
              <li><strong>Device & usage data</strong> — device model, OS, app version, anonymous telemetry to improve reliability.</li>
              <li><strong>Camera & media</strong> — camera access for scanning (processing occurs on-device by default).</li>
              <li><strong>Diagnostics</strong> — crash reports and logs (minimized and anonymized where possible).</li>
            </ul>
          </section>

          <section id="how-we-use">
            <h2>How we use data</h2>
            <p>We use data to:</p>
            <ul>
              <li>Provide core app functionality and features.</li>
              <li>Respond to support requests and communications.</li>
              <li>Improve performance, security, and reliability.</li>
              <li>Comply with legal requirements.</li>
            </ul>
          </section>

          <section id="legal-basis">
            <h2>Legal basis (GDPR)</h2>
            <p>
              For users in the EEA, we rely on the following legal bases: contract performance, legal compliance,
              legitimate interests (balanced with your rights), and consent for optional features like analytics.
            </p>
          </section>

          <section id="third-parties">
            <h2>Third‑party services</h2>
            <p>
              We rely on a small set of third-party providers (for example, analytics, crash reporting, and email
              delivery). These providers process only the data necessary to perform their service and are bound by
              contractual safeguards. We aim to use processors that support strong privacy guarantees.
            </p>
          </section>

          <section id="data-retention">
            <h2>Data retention</h2>
            <p>
              We retain personal data only as long as necessary to provide the services and meet legal obligations. Logs
              and diagnostics are retained for limited periods to support stability and troubleshooting.
            </p>
          </section>

          <section id="your-rights">
            <h2>Your rights</h2>
            <p>
              Depending on your jurisdiction you may have the right to access, correct, delete, or restrict processing of
              your personal information. To exercise these rights, or to request a portable copy of your data, contact us
              at <a href={`mailto:${footerDetails.email}`}>{footerDetails.email}</a>.
            </p>
          </section>

          <section id="apps">
            <h2>Normad apps — the family</h2>
            <p>
              Normad is a collection of small apps that each focus on a single task. Each app follows the same privacy
              principles described in this policy. The current apps in the Normad family are listed below — click through
              to each app's page for details about features and any app-specific data handling.
            </p>
            <ul>
              {apps.map((a) => (
                <li key={a.slug}>
                  <strong>{a.name}</strong> — {a.short} {a.url ? (<a href={a.url}>Learn more</a>) : null}
                </li>
              ))}
            </ul>
          </section>

          <section id="app-store">
            <h2>Marketplace & App Store guidance</h2>
            <p>
              For App Store Connect and other marketplace forms, use this concise summary: camera access is used for
              scanning; email or phone are collected only if you opt-in; analytics and crash logs are optional/aggregated;
              and device identifiers are used for diagnostics and not sold for advertising purposes.
            </p>
          </section>

          <section id="contact">
            <h2>Contact</h2>
            <p>
              Questions about this policy, data requests, or privacy concerns can be sent to <a href={`mailto:${footerDetails.email}`}>{footerDetails.email}</a>.
            </p>
          </section>

          <footer>
            <p className="text-sm">This document is intended as a clear, developer-friendly privacy reference for Normad Apps.</p>
          </footer>
        </div>
      </Section>
    </Container>
  );
};

export default PrivacyPage;
