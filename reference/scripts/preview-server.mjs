import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import net from 'node:net';
import path from 'node:path';

export function projectRoot(scriptUrl) {
  return path.resolve(path.dirname(scriptUrl), '..');
}

function isPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => server.close(() => resolve(true)));
    server.listen(port, '127.0.0.1');
  });
}

/**
 * Start `vite preview` for dist/ on a private free port and resolve once the
 * server answers with this project's HTML. A random port range plus a content
 * probe keeps concurrent runs on the same machine from talking to each other.
 */
export async function startPreview({ root, port, timeoutMs = 60000 } = {}) {
  const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!existsSync(viteBin)) throw new Error('vite is not installed: run npm ci first');
  const basePort = typeof port === 'number' ? port : 42000 + Math.floor(Math.random() * 5000);
  let lastError = null;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const tryPort = basePort + attempt;
    if (!(await isPortFree(tryPort))) {
      lastError = new Error('port ' + String(tryPort) + ' is busy');
      continue;
    }
    const child = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(tryPort), '--strictPort'], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    child.stdout.on('data', (chunk) => { output += String(chunk); });
    child.stderr.on('data', (chunk) => { output += String(chunk); });
    const url = 'http://127.0.0.1:' + String(tryPort) + '/';
    const stop = () => {
      if (child.exitCode === null && !child.killed) child.kill();
    };
    const startedAt = Date.now();
    let ready = false;
    while (Date.now() - startedAt < Math.min(timeoutMs, 20000)) {
      if (child.exitCode !== null) {
        lastError = new Error('vite preview exited early (code ' + String(child.exitCode) + '): ' + output.slice(-300));
        break;
      }
      try {
        const response = await fetch(url);
        if (response.ok) {
          const text = await response.text();
          if (text.includes('Merecroft Language School')) {
            ready = true;
            break;
          }
          lastError = new Error('port ' + String(tryPort) + ' served an unexpected page');
          break;
        }
      } catch {
        // not listening yet
      }
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    if (ready) return { url, port: tryPort, stop, output: () => output };
    if (!lastError) lastError = new Error('vite preview did not answer on port ' + String(tryPort));
    stop();
  }
  throw lastError ?? new Error('could not start vite preview');
}
