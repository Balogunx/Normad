"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from './Container';
import Section from './Section';
import { apps } from '@/data/apps';

const AppsCarousel: React.FC = () => {
  return (
    <Section id="apps" title="Explore Normad Apps" description="Small, focused apps that make everyday tasks easier">
      <Container>
        <div className="overflow-x-auto no-scrollbar py-4">
          <div className="flex gap-4 items-stretch w-max">
            {apps.map((app) => (
              <Link key={app.slug} href={app.url} className="block min-w-[240px] max-w-xs bg-card-bg dark:bg-card-bg-dark border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  {app.logo ? (
                    <div className="flex-shrink-0">
                      <Image src={app.logo} alt={`${app.name} logo`} width={56} height={56} className="rounded-md" />
                    </div>
                  ) : null}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{app.name}</h3>
                    <p className="text-sm text-foreground-accent mb-4">{app.short}</p>
                    <div className="mt-auto">
                      <span className="text-primary font-medium">Learn more →</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default AppsCarousel;
