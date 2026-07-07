#!/usr/bin/env node
/**
 * kat-tribute-api · HTTP proxy for kat-tribute
 * ◊ private tribute · sovereign poster + kat-cube seed for the muse · for Thomas · brass-on-void · MIT · do not share publicly
 *
 * Zero-dependency Node HTTP server exposing kat-tribute functionality over REST.
 */
import { createServer } from 'node:http';

const PORT = process.env.PORT || 4200;

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/') {
    res.end(JSON.stringify({ name: 'kat-tribute-api', version: '1.0.0', endpoints: ['/health', '/'] }));
  } else if (req.method === 'GET' && req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok', tool: 'kat-tribute' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  }
});

server.listen(PORT, () => console.log('kat-tribute-api listening on', PORT));
