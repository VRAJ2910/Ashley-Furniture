// Quick test to check if environment variables are loaded
// Run this with: node test-env.js

console.log('\n🔍 Checking Environment Variables...\n');

const envVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID'
];

let allSet = true;

envVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✓ ${varName}: ${value.substring(0, 20)}...`);
  } else {
    console.log(`✗ ${varName}: NOT SET`);
    allSet = false;
  }
});

console.log('\n' + '='.repeat(50));

if (allSet) {
  console.log('✅ All environment variables are set!');
} else {
  console.log('❌ Some environment variables are missing!');
  console.log('\nMake sure:');
  console.log('1. .env file exists in project root');
  console.log('2. All variables start with VITE_');
  console.log('3. No quotes around values');
  console.log('4. Restart dev server after changes');
}

console.log('='.repeat(50) + '\n');
