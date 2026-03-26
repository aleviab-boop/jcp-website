import { syncSlackReleaseNotes } from '../server/services/slackUpdateLog.js';

const result = await syncSlackReleaseNotes(50);
console.log('Sync result:', JSON.stringify(result, null, 2));
process.exit(0);
