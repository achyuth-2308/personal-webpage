import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, MapPin, Medal, Timer } from 'lucide-react';
import raceFinish from '@/assets/running/chennai-race-finish.jpg.asset.json';
import finisherMedal from '@/assets/running/10k-finisher-medal.jpg.asset.json';
import onTheCourse from '@/assets/running/on-the-course.jpg.asset.json';
import { Lightbox } from '@/components/portfolio/Lightbox';
import type { ProjectImage } from '@/types';

const raceGallery: ProjectImage[] = [
  {
    id: 'chennai-race-finish',
    src: raceFinish.url,
    alt: 'Achyuth at the finish of the 10K at the Hexaware Dream Runners Half Marathon in Chennai',
    aspectRatio: 'landscape',
    caption: 'Finish line · Chennai · 19 July 2026',
  },
  {
    id: '10k-finisher-medal',
    src: finisherMedal.url,
    alt: '10K finisher medal from the Hexaware Dream Runners Half Marathon 2026',
    aspectRatio: 'landscape',
    caption: 'A small reminder to keep showing up',
  },
  {
    id: 'on-the-course',
    src: onTheCourse.url,
    alt: 'Achyuth running and waving along the Chennai race course, bib 16558',
    aspectRatio: 'landscape',
    caption: 'Out on the course · bib 16558',
  },
];

export function RunningSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const lightboxImages = useMemo(() => raceGallery, []);

  return (
    <>
      <section id="running" className="scroll-mt-16 border-t border-border px-4 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid gap-8 border-b border-border pb-8 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-12 bg-rose-400" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-rose-400">
                  A practice beyond work
                </span>
              </div>
              <h2 className="text-4xl font-bold leading-[1.05] text-foreground md:text-5xl">
                Running, one day at a time.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pb-1">
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Most of the work happens on ordinary runs; race day is simply the one that gets a finish line and a photo. In July 2026, I ran the 10K at Chennai&rsquo;s 15th Hexaware Dream Runners Half Marathon. I came away tired, happy, and already thinking about the next run.
              </p>
            </div>
          </motion.div>

          <dl className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
            <div className="flex items-start gap-3 border-b border-border py-5 pr-3 sm:border-b-0 sm:border-r sm:pr-5">
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Distance</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">10 km</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 border-b border-border py-5 pl-3 sm:border-b-0 sm:border-r sm:px-5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Place</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">Chennai</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 py-5 pr-3 sm:border-r sm:px-5">
              <Timer className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Race day</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">19 July 2026</dd>
              </div>
            </div>
            <div className="flex items-start gap-3 py-5 pl-3 sm:pl-5">
              <Medal className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Bib</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">16558</dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[minmax(12rem,1fr)]">
            {raceGallery.map((image, index) => (
              <motion.figure
                key={image.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
                className={`overflow-hidden border border-border bg-card ${index === 0 ? 'md:col-span-7 md:row-span-2' : 'md:col-span-5'}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open photo: ${image.caption}`}
                  className="group block aspect-[4/3] w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:h-full md:aspect-auto"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </button>
                <figcaption className="border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  {image.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          isOpen={lightboxIndex !== null}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
