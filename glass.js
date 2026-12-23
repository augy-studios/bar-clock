// What is liquid glass here: the HUD over the clock canvas. The glass is
// liquid-glass.js; app.js draws its frames.

import { createLiquidGlass } from './liquid-glass.js';
import { bindQuality, getQuality, onQuality } from './glass-page.js';
import { startBlobs } from './glass-blobs.js';

const glass = createLiquidGlass({
    source: () => document.getElementById('clock-canvas'),
    layers: [{ host: 'body', z: 1, select: '#hud' }],
    governor: true,
});
window.liquidGlass = glass;

bindQuality();
startBlobs();
const follow = (quality) => glass.setEnabled(quality !== 'low');
onQuality(follow);
follow(getQuality());
