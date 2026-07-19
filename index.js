const bedrock = require('bedrock-protocol');
const http = require('http');

// Ultimate zero-resource web keep-alive portal
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ running: true, mode: "MAX_LIMIT" }));
});
server.listen(8080);

const botOptions = {
  host: 'DepresedFN.aternos.me', 
  port: 55879,              
  username: 'ServerBot247',      
  offline: true,                 // Instant cracked bypass
  skipValidation: true,          // Zero crypto strain
  version: '1.26.33',            // Forced to match your server protocol exactly
  connectTimeout: 30000,         
  concurrency: 3,                // Extreme RAM throttling protection
  viewDistance: 2                // Lowest possible world stream
};

let reconnectTimeout = null;
let activeClient = null;
let movementTimeout = null;

function createBot() {
  if (reconnectTimeout) clearTimeout(reconnectTimeout);
  if (movementTimeout) clearTimeout(movementTimeout);

  if (activeClient) {
    activeClient.removeAllListeners();
    try { activeClient.close(); } catch(e) {}
    activeClient = null;
  }
  
  try {
    activeClient = bedrock.createClient(botOptions);

    // SYSTEM-LEVEL NETWORK STRIPPER
    activeClient.on('packet', (packet) => {
      const name = packet.data.name;
      
      // 1. Instantly incinerate heavy chunk/world packets to maintain 0% CPU strain
      if (name === 'level_chunk' || name === 'subchunk' || name === 'network_chunk_publisher_update') {
        packet.metadata.intercept = true; 
        return;
      }

      // 2. Intelligent resource pack firewall
      if (name === 'resource_packs_info') {
        const packs = packet.data.texture_packs || [];
        let needsBypass = false;

        for (const pack of packs) {
          if (pack.size > 5242880) { // 5MB Limit
            needsBypass = true;
            break; 
          }
        }

        if (needsBypass) {
          packet.metadata.intercept = true;
          activeClient.queue('resource_pack_client_response', {
            response_status: 'completed',
            resourcepack_ids: packs.map(p => p.uuid)
          });
        }
      }
    });

    activeClient.on('spawn', () => {
      let tick = 0;

      function runAfkLoop() {
        if (!activeClient) return;
        tick++;

        let inputData = { _value: 0, asynchronous: true };
        let pos = { x: 0, y: 0, z: 0 };
        
        let yaw = Math.floor(Math.random() * 360);
        let pitch = Math.floor(Math.random() * 20) - 10;

        const sequence = tick % 6;
        const drift = parseFloat((Math.random() * 0.08 + 0.04).toFixed(2)); // Organic micro-movements

        if (sequence === 0) { pos.z = drift; }
        else if (sequence === 1) { inputData._value |= (1 << 4); pos.y = 0.
