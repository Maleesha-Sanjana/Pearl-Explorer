'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  COLOMBO_HUB,
  MAP_STOPS,
  MapStopInfo,
  PLANNER_DESTINATIONS,
  SRI_LANKA_MAP_URL,
} from '@/data/landingData';

type PlannerDest = (typeof PLANNER_DESTINATIONS)[number];

function estimateRoadKm(a: MapStopInfo, b: MapStopInfo): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  const straightKm = 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return Math.max(25, Math.round((straightKm * 1.38) / 5) * 5);
}

function formatDriveDuration(km: number, fromId: string, toId: string): string {
  if ((fromId === 'Kandy' && toId === 'Ella') || (fromId === 'Ella' && toId === 'Kandy')) {
    return 'Scenic Train • 6h';
  }
  const totalMinutes = Math.round((km / 46) * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = Math.round((totalMinutes % 60) / 5) * 5;
  if (hours === 0) return `${mins}m drive`;
  if (mins === 0 || mins === 60) return `${hours + (mins === 60 ? 1 : 0)}h drive`;
  return `${hours}h ${mins}m drive`;
}

function buildSmoothRoutePath(points: MapStopInfo[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    // Gentle arc curve perpendicular to segment
    const curveOffset = Math.min(34, len * 0.16) * (i % 2 === 0 ? -1 : 1);
    const cx = mx + (-dy / len) * curveOffset;
    const cy = my + (dx / len) * curveOffset;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p1.x} ${p1.y}`;
  }
  return d;
}

function getLabelPositionClasses(align?: 'left' | 'right' | 'top' | 'bottom'): string {
  switch (align) {
    case 'left':
      return 'right-full mr-2 top-1/2 -translate-y-1/2';
    case 'top':
      return 'bottom-full mb-1.5 left-1/2 -translate-x-1/2';
    case 'bottom':
      return 'top-full mt-1.5 left-1/2 -translate-x-1/2';
    case 'right':
    default:
      return 'left-full ml-2 top-1/2 -translate-y-1/2';
  }
}

export default function TripPlannerSection() {
  const [selectedDestinations, setSelectedDestinations] = useState<PlannerDest[]>([
    'Sigiriya',
    'Kandy',
    'Ella',
  ]);
  const [travelDates, setTravelDates] = useState('Jan 14 – Jan 24, 2027 (10 Days)');
  const [budget, setBudget] = useState('$1,200 – $2,000 (Comfort)');
  const [interests, setInterests] = useState('Wildlife Safaris, Tea Trails & Heritage');
  const [travelStyle, setTravelStyle] = useState('Balanced Pace (Private Driver)');
  const [includeHotelsTransport, setIncludeHotelsTransport] = useState(true);
  const [collaborateWithGuide, setCollaborateWithGuide] = useState(true);
  const [previewGenerated, setPreviewGenerated] = useState(false);

  const toggleDestination = (dest: PlannerDest) => {
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((item) => item !== dest) : [...prev, dest]
    );
    setPreviewGenerated(false);
  };

  const routePoints = useMemo<MapStopInfo[]>(() => {
    if (selectedDestinations.length === 0) return [COLOMBO_HUB];
    return [COLOMBO_HUB, ...selectedDestinations.map((dest) => MAP_STOPS[dest])];
  }, [selectedDestinations]);

  const routeLegs = useMemo(() => {
    const legs: Array<{
      step: number;
      stop: MapStopInfo;
      km: number;
      durationLabel: string;
    }> = [];
    for (let i = 1; i < routePoints.length; i++) {
      const prev = routePoints[i - 1];
      const curr = routePoints[i];
      const km = estimateRoadKm(prev, curr);
      legs.push({
        step: i,
        stop: curr,
        km,
        durationLabel: formatDriveDuration(km, prev.id, curr.id),
      });
    }
    return legs;
  }, [routePoints]);

  const estimatedKm = useMemo(
    () => routeLegs.reduce((sum, leg) => sum + leg.km, 0),
    [routeLegs]
  );

  const routePath = useMemo(() => buildSmoothRoutePath(routePoints), [routePoints]);

  const routeSummary =
    selectedDestinations.length > 0
      ? `Colombo → ${selectedDestinations.join(' → ')}`
      : 'Colombo (Select stops to preview route)';

  return (
    <section
      id="trip-planner"
      className="py-16 md:py-20 bg-light-surface-dim border-y border-warm-sand-border"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-light-surface rounded-xl border border-warm-sand-border p-6 md:p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Your Journey, Your Way
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Build a custom day-by-day route across Sri Lanka, or pair up with a licensed local
              guide.
            </p>
          </div>

          {/* Select Destinations */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                1. Select Destinations (Click chips or pins on the map)
              </span>
              {selectedDestinations.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDestinations([]);
                    setPreviewGenerated(false);
                  }}
                  className="font-label text-label-sm text-light-on-secondary-container hover:underline"
                >
                  Clear route
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {PLANNER_DESTINATIONS.map((dest) => {
                const orderIdx = selectedDestinations.indexOf(dest);
                const isSelected = orderIdx !== -1;
                return (
                  <button
                    key={dest}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDestination(dest)}
                    className={
                      isSelected
                        ? 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md transition-colors shadow-sm'
                        : 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-warm-sand-border bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors'
                    }
                  >
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-light-primary text-light-on-primary font-mono text-[10px] leading-none">
                        {orderIdx + 1}
                      </span>
                    )}
                    <span>{dest}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dates & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">2. Travel Dates</span>
              <input
                type="text"
                value={travelDates}
                onChange={(e) => setTravelDates(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                3. Travel Budget (USD)
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>$1,200 – $2,000 (Comfort)</option>
                <option>$2,000 – $3,500 (Boutique)</option>
                <option>$3,500+ (Luxury Private)</option>
              </select>
            </label>
          </div>

          {/* Interests & Travel Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                4. Interests &amp; Activities
              </span>
              <select
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Wildlife Safaris, Tea Trails &amp; Heritage</option>
                <option>Beaches, Surfing &amp; Whale Watching</option>
                <option>Cultural Festivals &amp; Local Cuisine</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                5. Travel Style
              </span>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="rounded-md border border-warm-sand-border bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Balanced Pace (Private Driver)</option>
                <option>Slow &amp; Scenic (Rail + Boutique)</option>
                <option>Active Adventure</option>
              </select>
            </label>
          </div>

          {/* Add-ons & Guide Mode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <label className="flex items-center gap-3 p-3.5 rounded-lg border border-warm-sand-border bg-light-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={includeHotelsTransport}
                onChange={(e) => setIncludeHotelsTransport(e.target.checked)}
                className="rounded text-light-primary focus:ring-light-primary"
              />
              <div>
                <div className="font-title text-title-sm text-light-on-surface">
                  Include Hotels &amp; Transport
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Auto-match verified stays &amp; SUV
                </div>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3.5 rounded-lg border border-warm-sand-border bg-light-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={collaborateWithGuide}
                onChange={(e) => setCollaborateWithGuide(e.target.checked)}
                className="rounded text-light-on-secondary-container focus:ring-light-secondary"
              />
              <div>
                <div className="font-title text-title-sm text-light-on-surface">
                  Collaborate with Local Guide
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Co-edit itinerary or plan solo
                </div>
              </div>
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setPreviewGenerated(true)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                auto_awesome
              </span>
              <span>Create My Trip</span>
            </button>
            <Link
              href="/trip-planner"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline"
            >
              <span>Open Full Itinerary</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Free itinerary preview • No upfront payment
            </span>
          </div>

          {previewGenerated && (
            <div className="rounded-lg border border-light-tertiary/30 bg-light-tertiary-container p-4 text-light-on-tertiary-container font-body text-body-sm">
              Draft route ready for <strong>{routeSummary}</strong> ({travelDates}, {budget}).
              {collaborateWithGuide
                ? ' Matched with licensed guides below for co-editing.'
                : ' Configured for solo self-guided travel.'}
            </div>
          )}
        </div>

        {/* Interactive Illustrated Sri Lanka Map Preview Card */}
        <div className="lg:col-span-5 bg-light-surface rounded-xl border border-warm-sand-border p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-title text-title-lg text-light-on-surface">Live Route Preview</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{routeSummary}</p>
            </div>
            <span className="font-mono text-mono-md text-light-on-secondary-container tabular-nums shrink-0 px-2.5 py-1 rounded-full bg-light-secondary-container">
              {estimatedKm} km
            </span>
          </div>

          <div className="rounded-xl bg-[#F7F6F2] border border-warm-sand-border p-2 sm:p-3 overflow-hidden">
            <div className="relative w-full max-w-[360px] mx-auto aspect-[3/4]">
              <Image
                src={SRI_LANKA_MAP_URL}
                alt="Illustrated Sri Lanka map showing destinations and live route"
                fill
                className="object-contain select-none pointer-events-none"
              />

              {/* Animated Curved Route Line Overlay */}
              <svg
                viewBox="0 0 720 960"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {routePath && (
                  <>
                    <path
                      d={routePath}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.92"
                    />
                    <path
                      d={routePath}
                      fill="none"
                      stroke="#F26D1F"
                      strokeWidth="4.5"
                      strokeDasharray="10 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-route-flow"
                    />
                  </>
                )}
              </svg>

              {/* Colombo Start Hub Pin */}
              <div
                style={{
                  left: `${(COLOMBO_HUB.x / 720) * 100}%`,
                  top: `${(COLOMBO_HUB.y / 960) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="relative flex items-center justify-center">
                  <span className="w-5 h-5 rounded-full bg-light-primary border-2 border-white shadow-md flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </span>
                  <span
                    className={`absolute whitespace-nowrap px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] leading-tight shadow-md ${getLabelPositionClasses(
                      COLOMBO_HUB.labelAlign
                    )}`}
                  >
                    Colombo
                  </span>
                </div>
              </div>

              {/* Selectable Destination Pins */}
              {PLANNER_DESTINATIONS.map((dest) => {
                const stop = MAP_STOPS[dest];
                const orderIdx = selectedDestinations.indexOf(dest);
                const isSelected = orderIdx !== -1;

                return (
                  <button
                    key={dest}
                    type="button"
                    onClick={() => toggleDestination(dest)}
                    aria-pressed={isSelected}
                    title={isSelected ? `Remove ${dest} from route` : `Add ${dest} to route`}
                    style={{
                      left: `${(stop.x / 720) * 100}%`,
                      top: `${(stop.y / 960) * 100}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none ${
                      isSelected ? 'z-30' : 'z-10 hover:z-20'
                    }`}
                  >
                    <span className="relative flex items-center justify-center">
                      {isSelected && (
                        <span className="absolute w-8 h-8 rounded-full bg-light-secondary/30 animate-ping" />
                      )}
                      <span
                        className={
                          isSelected
                            ? 'relative w-6 h-6 rounded-full bg-light-secondary text-white border-2 border-white shadow-md flex items-center justify-center font-mono text-[11px] font-bold transition-transform group-hover:scale-110'
                            : 'relative w-4 h-4 rounded-full bg-white/95 border-2 border-light-tertiary shadow-sm transition-transform group-hover:scale-125 group-hover:border-light-secondary'
                        }
                      >
                        {isSelected ? orderIdx + 1 : null}
                      </span>
                      <span
                        className={`absolute whitespace-nowrap px-2 py-0.5 rounded-full font-label text-[11px] leading-tight shadow transition-all ${getLabelPositionClasses(
                          stop.labelAlign
                        )} ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary font-semibold'
                            : 'bg-white/90 text-light-on-surface border border-warm-sand-border/80 opacity-85 group-hover:opacity-100'
                        }`}
                      >
                        {stop.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Leg-by-Leg Itinerary Summary */}
          {routeLegs.length === 0 ? (
            <div className="rounded-lg border border-dashed border-warm-sand-border bg-light-surface-container-low px-4 py-4 text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Select any destination chips on the left or click pins on the Sri Lanka map to
                preview your live route.
              </p>
            </div>
          ) : (
            <div className="flex flex-col">
              {routeLegs.map((leg, idx) => (
                <div
                  key={leg.stop.id}
                  className={`flex items-center justify-between gap-2 py-2.5 ${
                    idx < routeLegs.length - 1 ? 'border-b border-warm-sand-border' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-light-secondary text-white font-mono text-[11px] font-semibold shrink-0">
                      {leg.step}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface truncate">
                      {leg.stop.highlight}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-body-sm tabular-nums shrink-0 ${
                      leg.durationLabel.includes('Train')
                        ? 'text-light-tertiary font-semibold'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {leg.km} km • {leg.durationLabel}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
