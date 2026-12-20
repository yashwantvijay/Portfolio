import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = process.env.TEMP + '\\portfolio-cdp-' + process.pid;
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--remote-debugging-port=9229', '--user-data-dir=' + profile, 'http://127.0.0.1:5173/'], { stdio: 'ignore' });
let socket;
let nextId = 0;
const pending = new Map();
const browserErrors = [];
function send(method, params = {}) {
  const id = ++nextId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}
try {
  let target;
  for (let i = 0; i < 50; i++) {
    try {
      const pages = await (await fetch('http://127.0.0.1:9229/json')).json();
      target = pages.find(page => page.type === 'page' && page.url.includes('5173'));
      if (target) break;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  assert.ok(target, 'Chrome debugging target available');
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') browserErrors.push(message.params.exceptionDetails.text);
    if (message.id && pending.has(message.id)) {
      const promise = pending.get(message.id); pending.delete(message.id);
      message.error ? promise.reject(new Error(message.error.message)) : promise.resolve(message.result);
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await mkdir('screenshots', { recursive: true });
  for (const width of [1440, 768, 390, 320]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1800, deviceScaleFactor: 1, mobile: width <= 390 });
    await send('Page.reload', { ignoreCache: true });
    await new Promise(resolve => setTimeout(resolve, 800));
    const { result } = await send('Runtime.evaluate', { expression: '({viewport:innerWidth,scroll:document.documentElement.scrollWidth,cards:document.querySelectorAll(".project-card").length,menu:getComputedStyle(document.querySelector(".menu-toggle")).display})', returnByValue: true });
    const value = result.value;
    assert.equal(value.viewport, width, `viewport at ${width}px`);
    assert.ok(value.scroll <= width, `horizontal overflow at ${width}px: ${value.scroll}`);
    assert.equal(value.cards, 3);
    if (width <= 390) assert.notEqual(value.menu, 'none');
    if (width === 390) {
      await send('Runtime.evaluate', { expression: 'document.querySelector(".menu-toggle").click()' });
      const opened = await send('Runtime.evaluate', { expression: 'document.querySelector(".menu-toggle").getAttribute("aria-expanded") === "true" && getComputedStyle(document.querySelector(".nav-links")).display !== "none"', returnByValue: true });
      assert.equal(opened.result.value, true, 'mobile menu opens');
      await send('Runtime.evaluate', { expression: 'document.querySelector(".nav-links a").click()' });
      const closed = await send('Runtime.evaluate', { expression: 'document.querySelector(".menu-toggle").getAttribute("aria-expanded") === "false"', returnByValue: true });
      assert.equal(closed.result.value, true, 'mobile menu closes after navigation');
    }
    const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`screenshots/${width}.png`, Buffer.from(data, 'base64'));
    process.stdout.write(`${width}px: no overflow, 3 cards, screenshot saved\n`);
  }
  assert.deepEqual(browserErrors, [], 'no browser exceptions');
} finally {
  socket?.close();
  child.kill();
}
