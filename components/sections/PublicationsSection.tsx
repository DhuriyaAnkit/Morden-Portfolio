'use client';

import { publications } from '@/data/content';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useEffect, useState } from 'react';

export default function PublicationsSection() {
  const [visiblePublications, setVisiblePublications] = useState<number[]>([]);

  useEffect(() => {
    const pubItems = document.querySelectorAll('[data-publication-item]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(
            (entry.target as HTMLElement).getAttribute('data-index') || '0'
          );
          setVisiblePublications((prev) => [...new Set([...prev, index])]);
        }
      });
    });

    pubItems.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="publications" className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Publications
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {publications.map((pub, idx) => (
            <div
              key={pub.id}
              data-publication-item
              data-index={idx}
              className={`transition-all duration-500 ${
                visiblePublications.includes(idx)
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-10'
              }`}
            >
              <Card
                variant="outlined"
                className="hover:bg-primary/5 transition-all duration-200 group"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                  {/* Left Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {pub.title}
                    </h3>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm text-muted-foreground">
                      <span>{pub.publication}</span>
                      <span className="hidden md:inline">•</span>
                      <span>{pub.year}</span>
                    </div>
                  </div>

                  {/* Button */}
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="sm">
                      View Paper →
                    </Button>
                  </a>

                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
