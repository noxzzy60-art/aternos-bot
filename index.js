const mineflayer = require('mineflayer');

function joinServer() {
  const bot = mineflayer.createBot({
    host: 'Arzanarchys1.aternos.me', // your Aternos IP
    port: 25565,
    username: 'KeepAliveBot' // bot name
  });

  bot.on('spawn', () => {
    console.log('✅ Bot joined the server!');
    setTimeout(() => {
      bot.quit();
      console.log('🔁 Bot left, rejoining soon...');
      setTimeout(joinServer, 60000); // rejoin every 1 minute
    }, 30000); // stay for 30 seconds
  });

  bot.on('error', err => console.log('⚠️ Error:', err));
  bot.on('end', () => console.log('🚪 Bot disconnected'));
}

joinServer();
