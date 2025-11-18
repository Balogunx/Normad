import React from 'react';
import Container from '@/components/Container';
import Section from '@/components/Section';
import { footerDetails } from '@/data/footer';

const ContactPage: React.FC = () => {
  return (
    <Container>
  <Section id="contact" title="Contact Normad Apps" description="Let us build something together">
        <div className="prose dark:prose-invert max-w-none">
          <p>
            Interested in working together? Email us at <a href={`mailto:${footerDetails.email}`}>{footerDetails.email}</a>
            or use the form below and we will get back within 2 business days.
          </p>

          <h3>Business & partnerships</h3>
          <p>
            For partnership or enterprise inquiries, please include a short description of your project, target
            platforms, and preferred timeline.
          </p>

          <h3>Phone</h3>
          <p>
            {footerDetails.telephone ? `International: ${footerDetails.telephone}` : 'Phone available on request.'}
          </p>

          <form className="mt-6 max-w-lg">
            <label className="block mb-2">Your email</label>
            <input type="email" placeholder="you@company.com" className="w-full px-4 py-3 rounded border" />

            <label className="block mt-4 mb-2">Project brief</label>
            <textarea rows={4} placeholder="Describe your project" className="w-full px-4 py-3 rounded border" />

            <button className="mt-4 px-5 py-3 bg-foreground text-background rounded-full">Send</button>
          </form>
        </div>
      </Section>
    </Container>
  );
};

export default ContactPage;
