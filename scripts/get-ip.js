const os = require('os');

const nets = os.networkInterfaces();
for (const name of Object.keys(nets)) {
  for (const net of nets[name]) {
    if (net.family === 'IPv4' && !net.internal) {
      console.log('\n📱 Access your app from your phone at:');
      console.log(`   http://${net.address}:3000\n`);
      process.exit(0);
    }
  }
}

console.log('\n❌ Could not find local IP address\n');
console.log('Make sure you are connected to a network.\n');
