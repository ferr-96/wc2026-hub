import { sendDailyDigest } from '../src/shared/digest.js';

async function main() {
  console.log('[digest] Sending daily digest...');
  const ok = await sendDailyDigest();
  if (ok) {
    console.log('[digest] Sent successfully.');
  } else {
    console.warn('[digest] Failed or no webhook configured.');
    process.exit(1);
  }
}

main();
