import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { findChrome } from './chrome-path.mjs';
import { startPreview } from './preview-server.mjs';

/** Run a mobile Lighthouse performance audit against `url`. */
export async function runLighthouse(url, { chromePath = findChrome() } = {}) {
  if (!chromePath) {
    throw new Error('No Chromium found. Set CHROME_PATH or run: npx playwright-core install chromium');
  }
  const chrome = await chromeLauncher.launch({
    chromePath,
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
    logLevel: 'error'
  });
  try {
    const result = await lighthouse(url, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance']
    });
    if (!result || !result.lhr) throw new Error('Lighthouse returned no report');
    const lhr = result.lhr;
    const perf = lhr.categories.performance ? lhr.categories.performance.score : null;
    const lcp = lhr.audits['largest-contentful-paint'] ? lhr.audits['largest-contentful-paint'].numericValue : null;
    const cls = lhr.audits['cumulative-layout-shift'] ? lhr.audits['cumulative-layout-shift'].numericValue : null;
    const summary = {
      url,
      lighthouseVersion: lhr.lighthouseVersion,
      fetchTime: lhr.fetchTime,
      formFactor: lhr.configSettings ? lhr.configSettings.formFactor : null,
      performanceScore: perf === null || perf === undefined ? null : Math.round(perf * 100),
      lcpMs: lcp === null || lcp === undefined ? null : Math.round(lcp),
      cls: cls === null || cls === undefined ? null : Number(cls.toFixed(4)),
      userAgent: lhr.userAgent
    };
    return { summary, report: result.report, lhr };
  } finally {
    await chrome.kill();
  }
}

function parseArgs(argv) {
  const options = { outDir: 'docs/checks' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out-dir') options.outDir = argv[i + 1];
  }
  return options;
}

async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const options = parseArgs(process.argv.slice(2));
  const outDir = path.resolve(root, options.outDir);
  mkdirSync(outDir, { recursive: true });
  if (!existsSync(path.join(root, 'dist', 'index.html'))) {
    console.error('dist/index.html is missing. Run `npm run build` first.');
    process.exit(1);
  }
  const server = await startPreview({ root });
  try {
    const { summary, report } = await runLighthouse(server.url);
    writeFileSync(path.join(outDir, 'lighthouse.report.json'), report);
    writeFileSync(path.join(outDir, 'lighthouse-summary.json'), JSON.stringify(summary, null, 2) + '\n');
    console.log(JSON.stringify(summary, null, 2));
    const pass = (summary.performanceScore ?? 0) >= 90 && (summary.lcpMs ?? 99999) < 2500 && (summary.cls ?? 1) < 0.1;
    console.log((pass ? 'PASS' : 'FAIL') + ' Q4 Lighthouse performance=' + summary.performanceScore + ' LCP=' + summary.lcpMs + 'ms CLS=' + summary.cls);
    process.exitCode = pass ? 0 : 1;
  } finally {
    server.stop();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error && error.stack ? error.stack : String(error));
    process.exit(1);
  });
}
