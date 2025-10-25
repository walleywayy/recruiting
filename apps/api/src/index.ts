import Fastify from 'fastify';
const server = Fastify({ logger: false });
const PORT = Number(process.env.PORT || 4000);

server.get('/health', async () => ({ ok: true, service: 'api' }));
server.get('/api/v1/ping', async () => ({ ok: true, data: 'pong' }));

server.listen({ port: PORT, host: '0.0.0.0' })
  .then(() => console.log(`API listening on http://localhost:${PORT}`))
  .catch((err) => { console.error(err); process.exit(1); });
