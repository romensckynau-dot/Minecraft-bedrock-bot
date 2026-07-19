const bedrock = require('bedrock-protocol');
const http = require('http');

// 1. Web server to prevent the cloud host from sleeping
http.createServer((req, res) => {
  res.write("Bot is alive and running!");
  res.end();
}).listen(8080);

// 2. Minecraft Bot Settings
// Replace the values below with your actual server information
const botOptions = {
  host: 'YOUR_SERVER_IP', // e.g., 'my-server.aternos.me' or a numerical IP
  port: 19132,            // Change this if your server uses a custom port
  username: 'ServerBot247',
  offline: true           // Set to true if your server allows unauthenticated accounts
};

function createBot() {
  console.log('Attempting to connect bot to server...');
  const client = bedrock.createClient(botOptions);

  client.on('spawn', () => {
    console.log('Success: Bot has spawned into the world!');
  });

  // Automatically attempt to reconnect if disconnected or kicked
  client.on('close', () => {
    console.log('Bot disconnected. Retrying connection in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  client.on('error', (err) => {
    console.error('An error occurred:', err);
  });
}

// Start the bot loop
createBot();
