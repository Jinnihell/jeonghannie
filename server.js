const mysql = require('mysql2/promise');
require('dotenv').config();

async function test() {
  // Debugging: This will show you if the .env file is actually being loaded
  console.log('--- Connection Attempt ---');
  console.log('Host:', process.env.DB_HOST);
  console.log('User:', process.env.DB_USER);

  try {
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
      ssl: { 
        // FIX: Set to false to allow the Aiven self-signed certificate
        rejectUnauthorized: false 
      }
    });

    console.log('✅ Connected to Aiven MySQL successfully!');
    
    // Always close the connection after a test
    await conn.end();
    console.log('Connection closed cleanly.');

  } catch (err) {
    console.error('❌ Connection failed!');
    console.error('Error Name:', err.code);
    console.error('Message:', err.message);
  }
}

test();