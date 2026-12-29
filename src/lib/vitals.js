import { onCLS, onINP, onLCP, onFCP, onTTFB } from 'web-vitals';

/**
 * Reports Core Web Vitals.
 *
 * Two destinations:
 *  - always exposed on `window.__webVitals` so they can be read in the console
 *    or picked up by any analytics tool
 *  - if `window.__GA_MEASUREMENT_ID__` is set (Phase 5: GA4), also sent to
 *    Google Analytics as `web_vital` events
 *
 * Core Web Vitals are a confirmed Google ranking factor, so these numbers are
 * what tells us whether the image/CDN work is actually paying off.
 */
const send = (metric) => {
  const payload = {
    name: metric.name,
    value: metric.value,
    id: metric.id,
    rating: metric.rating,
    navigationType: metric.navigationType,
  };

  window.__webVitals = window.__webVitals || [];
  window.__webVitals.push(payload);

  const measurementId = window.__GA_MEASUREMENT_ID__;
  if (measurementId && typeof window.gtag === 'function') {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      metric_id: metric.id,
      metric_rating: metric.rating,
      non_interaction: true,
    });
  } else if (import.meta.env.DEV) {
    console.log(`[web-vitals] ${metric.name}: ${metric.value.toFixed(3)} (${metric.rating})`);
  }
};

export const reportWebVitals = () => {
  try {
    onCLS(send);
    onINP(send);
    onLCP(send);
    onFCP(send);
    onTTFB(send);
  } catch (error) {
    console.warn('[web-vitals] reporting unavailable', error);
  }
};
