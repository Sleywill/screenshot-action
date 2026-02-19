const core = require('@actions/core');
const fs = require('fs');
const path = require('path');
const https = require('https');

async function run() {
  try {
    const url = core.getInput('url', { required: true });
    const apiKey = core.getInput('api-key', { required: true });
    const output = core.getInput('output') || 'screenshot.png';
    const format = core.getInput('format') || 'png';
    const width = parseInt(core.getInput('width') || '1280', 10);
    const height = parseInt(core.getInput('height') || '800', 10);
    const fullPage = core.getInput('full-page') === 'true';
    const quality = parseInt(core.getInput('quality') || '80', 10);
    const delay = parseInt(core.getInput('delay') || '0', 10);
    const blockAds = core.getInput('block-ads') === 'true';
    const blockCookieBanners = core.getInput('block-cookie-banners') === 'true';
    const darkMode = core.getInput('dark-mode') === 'true';

    core.info(`📸 Taking screenshot of ${url}`);
    core.info(`   Format: ${format} | Size: ${width}x${height} | Full page: ${fullPage}`);

    const body = JSON.stringify({
      url,
      format,
      width,
      height,
      fullPage,
      quality,
      delay,
      blockAds,
      blockCookieBanners,
      darkMode,
    });

    const screenshot = await new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: 'api.snapapi.pics',
          path: '/v1/screenshot',
          method: 'POST',
          headers: {
            'X-Api-Key': apiKey,
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(body),
          },
        },
        (res) => {
          const chunks = [];
          res.on('data', (chunk) => chunks.push(chunk));
          res.on('end', () => {
            const buffer = Buffer.concat(chunks);
            if (res.statusCode !== 200) {
              let errorMsg;
              try {
                errorMsg = JSON.parse(buffer.toString()).error || buffer.toString();
              } catch {
                errorMsg = buffer.toString().slice(0, 500);
              }
              reject(new Error(`API returned ${res.statusCode}: ${errorMsg}`));
            } else {
              resolve(buffer);
            }
          });
        }
      );
      req.on('error', reject);
      req.write(body);
      req.end();
    });

    // Ensure output directory exists
    const dir = path.dirname(output);
    if (dir && dir !== '.') {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(output, screenshot);
    const stats = fs.statSync(output);

    core.info(`✅ Screenshot saved to ${output} (${(stats.size / 1024).toFixed(1)} KB)`);

    core.setOutput('file', output);
    core.setOutput('size', stats.size.toString());
  } catch (error) {
    core.setFailed(`Screenshot failed: ${error.message}`);
  }
}

run();
