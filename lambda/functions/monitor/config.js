// Shared alert settings. Used by index.js (what runs in AWS) and monitor.test.js (the tests),
// so the tests always check the real values, not a copy.
const CONSECUTIVE_THRESHOLD = parseInt(process.env.CONSECUTIVE_THRESHOLD || "2", 10);
const FLAP_THRESHOLD        = parseInt(process.env.FLAP_THRESHOLD || "4", 10);
const FLAP_WINDOW_MS        = 15 * 60 * 1000;
const COOLDOWN_MINUTES      = 30;

module.exports = { CONSECUTIVE_THRESHOLD, FLAP_THRESHOLD, FLAP_WINDOW_MS, COOLDOWN_MINUTES };
