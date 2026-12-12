import assert from 'node:assert';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppErrorBoundary } from '../src/components/AppErrorBoundary';

console.log('Testing AppErrorBoundary...');

const decodeHtml = (html: string) =>
  html
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

// 1. A child that does not throw renders normally.
{
  const html = decodeHtml(
    renderToStaticMarkup(
      React.createElement(
        AppErrorBoundary,
        null,
        React.createElement('div', null, 'healthy child content'),
      ),
    ),
  );
  assert.ok(html.includes('healthy child content'), 'non-throwing child must render inside the boundary');
}

// 2. A throwing child: react-dom/server does NOT run error-boundary recovery
// (the error propagates out of renderToStaticMarkup), so per the handoff we
// test the static state derivation directly, then render the fallback that
// state produces.
{
  assert.deepStrictEqual(
    AppErrorBoundary.getDerivedStateFromError(new Error('boom from child')),
    { hasError: true },
    'getDerivedStateFromError must switch the boundary into its error state',
  );

  const boundary = new AppErrorBoundary({
    children: React.createElement('div', null, 'never rendered'),
  });
  boundary.state = AppErrorBoundary.getDerivedStateFromError(new Error('boom from child'));
  const fallback = boundary.render() as React.ReactElement;
  const html = decodeHtml(renderToStaticMarkup(fallback));
  assert.ok(html.includes('Something went wrong'), 'fallback must say something went wrong');
  assert.ok(html.includes('failed'), 'fallback must say the page failed');
  assert.ok(html.includes('Reload'), 'fallback must offer a Reload button');
  assert.ok(!html.includes('never rendered'), 'fallback must not render the failing child');
}

console.log('appErrorBoundary tests passed');
