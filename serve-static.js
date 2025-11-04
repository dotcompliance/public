#!/usr/bin/env node

/**
 * Simple static file server for the DOT Compliance Demo website
 * Serves files from the public/ directory on port 5000
 */

import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, '..');

const PORT = 5000;
const PUBLIC_DIR = join(__dirname, 'public');

// MIME types for common file extensions
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json'
};

const server = createServer(async (req, res) => {
  try {
    // Parse the URL path
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // Remove query parameters
    filePath = filePath.split('?')[0];
    
    // Security: prevent directory traversal
    if (filePath.includes('..')) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('403 Forbidden');
      return;
    }
    
    // Construct full file path
    const fullPath = join(PUBLIC_DIR, filePath);
    
    // Try to read the file
    try {
      const data = await readFile(fullPath);
      
      // Determine content type
      const ext = extname(filePath);
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      
      // Set appropriate headers
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': ext === '.html' ? 'public, max-age=3600' : 'public, max-age=31536000'
      });
      
      res.end(data);
      
      console.log(`✓ ${req.method} ${req.url} → ${filePath}`);
      
    } catch (err) {
      // File not found, try to serve index.html for SPA-style routing
      if (err.code === 'ENOENT') {
        // If it's a directory request, try index.html
        if (!extname(filePath)) {
          try {
            const indexPath = join(fullPath, 'index.html');
            const data = await readFile(indexPath);
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
            console.log(`✓ ${req.method} ${req.url} → ${filePath}/index.html`);
            return;
          } catch {}
        }
        
        // Otherwise return 404
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1><p>The requested file was not found.</p>');
        console.log(`✗ ${req.method} ${req.url} → 404 Not Found`);
      } else {
        throw err;
      }
    }
    
  } catch (error) {
    console.error('Server error:', error);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('500 Internal Server Error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n' + '='.repeat(60));
  console.log('🌐 DOT Compliance Demo - Static Site Server');
  console.log('='.repeat(60));
  console.log(`\n✓ Server running on http://0.0.0.0:${PORT}`);
  console.log(`✓ Serving files from: ${PUBLIC_DIR}`);
  console.log('\n📄 Available pages:');
  console.log('   • Homepage: /');
  console.log('   • Services: /services/new-usdot.html');
  console.log('   • Blog: /blog/blog-post-1.html');
  console.log('   • SEO Checklist: /seo-checklist.html');
  console.log('   • Sitemap: /sitemap.xml');
  console.log('\n' + '='.repeat(60) + '\n');
});