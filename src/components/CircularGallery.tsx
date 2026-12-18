import { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/siteData';

interface CircularGalleryProps {
  items?: PortfolioItem[];
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

interface SpherePoint {
  nx: number;
  ny: number;
  nz: number;
}

function buildFibonacciSphere(count: number): SpherePoint[] {
  const points: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push({
      nx: Math.cos(theta) * radiusAtY,
      ny: y,
      nz: Math.sin(theta) * radiusAtY,
    });
  }
  return points;
}

export function CircularGallery({
  items,
  eyebrow = 'Interactive 3D Showcase',
  heading = 'Moments Worth Remembering.',
  ctaLabel,
  ctaTo,
}: CircularGalleryProps) {
  // Populate 16 medallions around the 3D sphere using real TT Events photos
  const galleryItems = useMemo(() => {
    if (items && items.length > 0) return items;
    const realItems = PORTFOLIO_ITEMS.filter((item) => !item.isSampleInspiration);
    const desiredCount = 16;
    const result: PortfolioItem[] = [];
    for (let i = 0; i < desiredCount; i++) {
      result.push(realItems[i % realItems.length]);
    }
    return result;
  }, [items]);

  const count = galleryItems.length;
  const spherePoints = useMemo(() => buildFibonacciSphere(count), [count]);

  const shouldReduceMotion = useReducedMotion();

  const rotY = useMotionValue(0.35);
  const rotX = useMotionValue(-0.12);
  const [angles, setAngles] = useState({ y: 0.35, x: -0.12 });
  const [sphereRadius, setSphereRadius] = useState(255);
  const [tileSize, setTileSize] = useState(112);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<PortfolioItem | null>(null);
  const [selectedLightbox, setSelectedLightbox] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (!selectedLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLightbox]);

  const dragState = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    startRotY: 0,
    startRotX: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velY: 0,
    velX: 0,
    movedDistance: 0,
  });

  const animY = useRef<ReturnType<typeof animate> | null>(null);
  const animX = useRef<ReturnType<typeof animate> | null>(null);

  useMotionValueEvent(rotY, 'change', (latest) => {
    if (Number.isFinite(latest)) {
      setAngles((prev) => ({ ...prev, y: latest }));
    }
  });

  useMotionValueEvent(rotX, 'change', (latest) => {
    if (Number.isFinite(latest)) {
      setAngles((prev) => ({ ...prev, x: latest }));
    }
  });

  // Responsive sphere radius & medallion size
  useEffect(() => {
    const updateSizing = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSphereRadius(142);
        setTileSize(72);
      } else if (w < 1024) {
        setSphereRadius(205);
        setTileSize(92);
      } else {
        setSphereRadius(255);
        setTileSize(114);
      }
    };
    updateSizing();
    window.addEventListener('resize', updateSizing);
    return () => window.removeEventListener('resize', updateSizing);
  }, []);

  // Gentle ambient rotation when idle
  useEffect(() => {
    if (shouldReduceMotion || isHovered || selectedLightbox) return;
    let frameId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!dragState.current.isDragging) {
        rotY.set(rotY.get() + dt * 0.14);
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldReduceMotion, isHovered, selectedLightbox, rotY]);

  // Project all sphere points into 3D space
  const projected = useMemo(() => {
    const cosY = Math.cos(angles.y);
    const sinY = Math.sin(angles.y);
    const cosX = Math.cos(angles.x);
    const sinX = Math.sin(angles.x);

    return spherePoints.map((pt, idx) => {
      // Rotate around Y axis
      const x1 = pt.nx * cosY + pt.nz * sinY;
      const z1 = -pt.nx * sinY + pt.nz * cosY;
      const y1 = pt.ny;

      // Rotate around X axis
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;
      const x2 = x1;

      // Surface orientation angles so each circular medallion lies tangent to the sphere
      const yawDeg = (Math.atan2(x2, z2) * 180) / Math.PI;
      const clampedY = Math.max(-1, Math.min(1, y2));
      const pitchDeg = (Math.asin(clampedY) * 180) / Math.PI;

      return {
        idx,
        item: galleryItems[idx],
        x: x2 * sphereRadius,
        y: -y2 * sphereRadius,
        z: z2 * sphereRadius,
        nz: z2, // -1 (back) to +1 (front)
        yawDeg,
        pitchDeg,
      };
    });
  }, [angles.x, angles.y, spherePoints, galleryItems, sphereRadius]);

  // Active item is whichever medallion is closest to front-center (nz maximal)
  const activeEntry = useMemo(() => {
    let best = projected[0];
    for (const entry of projected) {
      if (entry && (!best || entry.nz > best.nz)) {
        best = entry;
      }
    }
    return best;
  }, [projected]);

  const rotateToPoint = (idx: number) => {
    const pt = spherePoints[idx];
    if (!pt) return;
    animY.current?.stop();
    animX.current?.stop();

    const targetY = -Math.atan2(pt.nx, pt.nz);
    const targetX = Math.asin(Math.max(-1, Math.min(1, pt.ny)));

    const currentY = rotY.get();
    const twoPi = Math.PI * 2;
    const deltaY = ((((targetY - currentY) % twoPi) + twoPi + Math.PI) % twoPi) - Math.PI;

    animY.current = animate(rotY, currentY + deltaY, {
      type: 'spring',
      stiffness: 95,
      damping: 20,
    });
    animX.current = animate(rotX, -targetX * 0.75, {
      type: 'spring',
      stiffness: 95,
      damping: 20,
    });
  };

  const handleStep = (direction: -1 | 1) => {
    animY.current?.stop();
    animY.current = animate(rotY, rotY.get() + direction * ((Math.PI * 2) / 7), {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    animY.current?.stop();
    animX.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragState.current = {
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      startRotY: rotY.get(),
      startRotX: rotX.get(),
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: now,
      velY: 0,
      velX: 0,
      movedDistance: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDragging) return;
    const now = performance.now();
    const dt = Math.max(now - dragState.current.lastTime, 8);
    const dx = e.clientX - dragState.current.lastX;
    const dy = e.clientY - dragState.current.lastY;
    const sensitivity = sphereRadius < 180 ? 0.0085 : 0.006;

    dragState.current.movedDistance += Math.abs(dx) + Math.abs(dy);
    dragState.current.velY = (dx * sensitivity) / (dt / 1000);
    dragState.current.velX = (-dy * sensitivity) / (dt / 1000);
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    dragState.current.lastTime = now;

    const totalDx = e.clientX - dragState.current.startX;
    const totalDy = e.clientY - dragState.current.startY;
    rotY.set(dragState.current.startRotY + totalDx * sensitivity);
    rotX.set(
      Math.max(-1.05, Math.min(1.05, dragState.current.startRotX - totalDy * sensitivity))
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDragging) return;
    dragState.current.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const vy = dragState.current.velY;
    const vx = dragState.current.velX;
    if (!shouldReduceMotion && (Math.abs(vy) > 0.15 || Math.abs(vx) > 0.15)) {
      animY.current = animate(rotY, rotY.get() + vy * 0.25, {
        type: 'spring',
        stiffness: 85,
        damping: 22,
        velocity: vy,
      });
      animX.current = animate(
        rotX,
        Math.max(-1.05, Math.min(1.05, rotX.get() + vx * 0.18)),
        {
          type: 'spring',
          stiffness: 85,
          damping: 22,
          velocity: vx,
        }
      );
    }
  };

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-[#3B071D] text-[#F7F1E8] py-14 sm:py-18 overflow-hidden select-none"
    >
      {/* Ambient Burgundy Radial Depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(100,21,47,0.55) 0%, rgba(59,7,29,0.96) 62%, #280414 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#C5A46D] mb-3">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#F7F1E8]">
            {heading}
          </h2>
        </motion.div>

        {/* 3D Spherical Orb Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-label="Interactive 3D spherical event photography gallery"
          style={{ perspective: '1100px' }}
          className="relative mx-auto h-[340px] sm:h-[460px] lg:h-[560px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
        >
          {/* Glossy Dark Burgundy Sphere Core + Champagne Rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-[#C5A46D]/35"
            style={{
              width: sphereRadius * 2.02,
              height: sphereRadius * 2.02,
              background:
                'radial-gradient(circle at 34% 28%, rgba(100,21,47,0.8) 0%, rgba(45,6,23,0.94) 55%, rgba(20,3,10,0.98) 100%)',
              boxShadow:
                '0 0 90px rgba(197,164,109,0.14), inset 0 0 60px rgba(197,164,109,0.12)',
            }}
          />

          {/* Subtle Outer Orbital Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-[#C5A46D]/20"
            style={{
              width: sphereRadius * 2.26,
              height: sphereRadius * 2.26,
            }}
          />

          {/* 3D Medallion Tiles */}
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="relative flex items-center justify-center"
          >
            {projected.map(({ idx, item, x, y, z, nz, yawDeg, pitchDeg }) => {
              const isFront = activeEntry?.idx === idx;
              const isVisibleFront = nz > -0.15;
              const depthOpacity = nz > 0 ? 0.45 + nz * 0.55 : Math.max(0.08, 0.25 + nz * 0.2);
              const zIndex = Math.round((nz + 1) * 100) + 10;

              return (
                <div
                  key={`${item.id}-${idx}`}
                  style={{
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${yawDeg.toFixed(1)}deg) rotateX(${pitchDeg.toFixed(1)}deg)`,
                    opacity: depthOpacity,
                    zIndex,
                    pointerEvents: isVisibleFront ? 'auto' : 'none',
                  }}
                  className="absolute will-change-transform"
                >
                                            <button
                    type="button"
                    aria-label={`View ${item.title} (${item.category})`}
                    onMouseEnter={() => setHoveredItem(item)}
                    onMouseLeave={() => setHoveredItem(null)}
                    onFocus={() => setHoveredItem(item)}
                    onBlur={() => setHoveredItem(null)}
                    onClick={() => {
                      if (dragState.current.movedDistance > 8) return;
                      if (isFront || nz > 0.72) {
                        setSelectedLightbox(item);
                      } else {
                        rotateToPoint(idx);
                      }
                    }}
                    style={{ width: tileSize, height: tileSize }}
                    className={`group relative rounded-full overflow-hidden bg-[#282126] transition-transform duration-300 ease-out hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${isFront
                      ? 'border-2 border-[#C5A46D] shadow-[0_0_28px_rgba(197,164,109,0.5)]'
                      : 'border border-[#C5A46D]/60 shadow-[0_8px_24px_rgba(0,0,0,0.55)]'
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      loading="lazy"
                      className="w-full h-full object-cover pointer-events-none"
                    />
                    {/* Glossy glass highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)',
                      }}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Left / Right Step Arrows */}
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => handleStep(-1)}
            aria-label="Rotate gallery left"
            className="hidden sm:flex absolute left-2 lg:left-4 z-[240] w-10 h-10 items-center justify-center rounded-full border border-[#C5A46D]/45 bg-[#3B071D]/80 text-[#E7DCCB] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => handleStep(1)}
            aria-label="Rotate gallery right"
            className="hidden sm:flex absolute right-2 lg:right-4 z-[240] w-10 h-10 items-center justify-center rounded-full border border-[#C5A46D]/45 bg-[#3B071D]/80 text-[#E7DCCB] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Instruction & Live Selected Event Details */}
        <div className="mt-6 sm:mt-8 text-center max-w-xl mx-auto">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-5">
            Drag to Explore. Tap a Photo to Discover.
          </p>

          {(() => {
            const displayedItem = hoveredItem ?? activeEntry?.item;
            if (!displayedItem) return null;
            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={displayedItem.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="min-h-[108px]"
                >
                  <p className="text-xs tracking-[0.2em] uppercase text-[#E7DCCB]/75 mb-1.5">
                    {displayedItem.category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F1E8] mb-2">
                    {displayedItem.title}
                  </h3>
                  <p className="text-sm text-[#E7DCCB]/85 leading-relaxed">
                    {displayedItem.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            );
          })()}
        </div>

        {ctaLabel && ctaTo && (
          <div className="mt-10 text-center">
            <Link
              to={ctaTo}
              className="inline-block px-9 py-4 border border-[#C5A46D] text-[#F7F1E8] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#C5A46D] hover:text-[#282126] transition-colors duration-300"
            >
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLightbox(null)}
            className="fixed inset-0 z-50 bg-[#282126]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="circular-lightbox-title"
              className="bg-[#F7F1E8] text-[#282126] max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden border border-[#C5A46D]/50 shadow-2xl"
            >
              <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[440px] bg-[#E7DCCB]">
                <img
                  src={selectedLightbox.image}
                  alt={selectedLightbox.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={() => setSelectedLightbox(null)}
                  aria-label="Close lightbox"
                  className="absolute top-4 right-4 p-2 text-[#282126]/70 hover:text-[#3B071D] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    {selectedLightbox.category}
                  </p>
                  <h3
                    id="circular-lightbox-title"
                    className="font-serif text-3xl text-[#3B071D] leading-tight mb-4"
                  >
                    {selectedLightbox.title}
                  </h3>
                  <p className="text-sm text-[#5C5258] leading-relaxed mb-6">
                    {selectedLightbox.description}
                  </p>

                  <div className="border-t border-[#C5A46D]/25 pt-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B071D] font-semibold mb-3">
                      Celebration Highlights
                    </p>
                    <ul className="space-y-2">
                      {selectedLightbox.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-sm text-[#282126]/85 flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedLightbox.isSampleInspiration && (
                  <p className="mt-6 text-xs italic text-[#5C5258] border-t border-[#C5A46D]/20 pt-4">
                    Note: Displayed as sample inspiration until verified client imagery is
                    supplied.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section >
  );
}
