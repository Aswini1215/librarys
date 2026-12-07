import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Users, Layers, Footprints } from 'lucide-react';

const STATS = [
  { id: 'books', label: 'Total Books', target: 45200, suffix: '+', icon: BookOpen },
  { id: 'members', label: 'Registered Members', target: 12850, suffix: '+', icon: Users },
  { id: 'categories', label: 'Book Categories', target: 8, suffix: ' Core Wings', icon: Layers },
  { id: 'visitors', label: 'Daily Visitors', target: 1240, suffix: '+', icon: Footprints },
];

export default function Statistics() {
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1400;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(STATS.map((stat) => Math.round(stat.target * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="stats-section" aria-label="Library Statistics">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="stat-card"
                data-reveal="scale"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="stat-icon">
                  <Icon size={26} />
                </div>
                <div className="stat-number">
                  {counts[idx].toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
