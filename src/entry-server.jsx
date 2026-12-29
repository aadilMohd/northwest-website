import React from 'react';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';

/**
 * Server entry used only by `scripts/prerender.mjs`.
 *
 * Uses the streaming renderer with `onAllReady` rather than `renderToString`
 * because routes are lazily loaded: the stream is only collected once every
 * chunk has resolved, so each prerendered page contains its full content
 * instead of an empty Suspense fallback.
 */
export function render(url) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      fn(value);
    };

    const timeout = setTimeout(() => {
      finish(reject, new Error(`Timed out prerendering ${url}`));
    }, 20000);

    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          const chunks = [];
          const writable = new Writable({
            write(chunk, _encoding, callback) {
              chunks.push(Buffer.from(chunk));
              callback();
            },
            final(callback) {
              clearTimeout(timeout);
              finish(resolve, Buffer.concat(chunks).toString('utf8'));
              callback();
            },
          });
          writable.on('error', (error) => {
            clearTimeout(timeout);
            finish(reject, error);
          });
          pipe(writable);
        },
        onShellError(error) {
          clearTimeout(timeout);
          finish(reject, error);
        },
        onError(error) {
          // Recoverable errors (e.g. a component throwing during a Suspense
          // boundary) are logged but do not abort the build.
          console.warn(`[prerender] recoverable error on ${url}:`, error.message);
        },
      }
    );
  });
}
