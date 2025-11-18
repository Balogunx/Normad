import React from 'react';
import Container from '@/components/Container';
import Section from '@/components/Section';

const AboutPage: React.FC = () => {
  return (
    <Container>
  <Section id="about" title="About Normad Apps" description="We design and build mobile products">
        <div className="prose dark:prose-invert max-w-none">
          <p>
            Normad Apps is a product-focused agency that helps startups and enterprises design, build, and launch mobile
            applications. We combine product strategy, UX design, and engineering to ship polished, maintainable apps.
          </p>

          <h3>Services</h3>
          <ul>
            <li>Product strategy and discovery workshops</li>
            <li>User experience & interface design (mobile-first)</li>
            <li>Native and cross-platform mobile development</li>
            <li>QA, performance optimization, and app store submission</li>
            <li>Ongoing maintenance, analytics, and growth instrumentation</li>
          </ul>

          <h3>Approach</h3>
          <p>
            We prioritize rapid validation, clear roadmaps, and delightfully simple experiences. Our teams work closely
            with founders and product managers to move from prototype to production quickly.
          </p>
        </div>
      </Section>
    </Container>
  );
};

export default AboutPage;
