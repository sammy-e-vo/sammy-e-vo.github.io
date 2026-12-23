// SamME: a bold-line cartoon desk buddy, sitting criss-cross, on a tall 240 x 320 screen.
// The figure is drawn in its own big units (1590 x 1605) and scaled down.
const SamME = (() => {
  const INK = '#120d0e', SKIN = '#d6a274', HAIR = '#0c090a', SHINE = '#574a50',
    GOLD = '#f2c238', RED = '#c43d4f', LIP = '#d9727a', WHITE = '#ffffff', PEACH = '#f4d2b4';
  const NAIL = '#ff5fa8';
  // what SamME wears: top, trim, shorts and their stripes, shoes
  const FITS = {
    monday:{ top: '#ffffff', trim: '#ffffff', shorts: '#ff5fa8', stripe: '#ff5fa8', shoe: '#ffffff', sole: '#ffb3d1', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, plaid: 1, art: 'star', kick: 'sneaker' },
    jet:   { top: '#ff5fa8', trim: '#ffffff', shoe: '#ff5fa8', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, shades: 1, tank: 1, crop: 1, cloud: 1, sleeve: SKIN, kick: 'heel', shorts: '#ff5fa8', stripe: '#ff5fa8', flare: 1, long: 1 },
    jet2:  { top: '#ff5fa8', trim: '#ffffff', shoe: '#ff5fa8', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, shades: 1, tank: 1, crop: 1, cloud: 1, sleeve: SKIN, kick: 'heel', shorts: '#2b2230', stripe: '#2b2230', skirt: 1, plain: 1 },
    jet3:  { top: '#ff5fa8', trim: '#ffffff', shoe: '#ff5fa8', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, shades: 1, tank: 1, crop: 1, cloud: 1, sleeve: SKIN, kick: 'heel', shorts: '#cfcbdc', stripe: '#cfcbdc', skirt: 1, plain: 1, disco: 1 },
    disco: { top: '#ff5fa8', trim: '#ffffff', shoe: '#ff5fa8', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, shades: 1, tank: 1, crop: 1, sleeve: SKIN, kick: 'heel', shorts: '#cfcbdc', stripe: '#cfcbdc', skirt: 1, plain: 1, disco: 1 },
    dizzy: { top: '#ff6fae', trim: '#ffffff', shorts: '#3d3850', stripe: '#5a5472', shoe: '#ff8cc4', sole: '#ffd34d', tread: '#e0a81e', fluff: '#ffffff', hoops: 1, blazer: 1 },
    beach: { top: '#ff5fa8', trim: '#ff5fa8', shorts: '#35c4c8', stripe: '#fff3a8', shoe: SKIN, sole: '#ff9a3d', tread: '#e07d20', fluff: SKIN, hoops: 1, sleeve: SKIN, tank: 1, skirt: 1, wrap: 1, kick: 'sunset', lei: 1, flower: 1 },
    swoon: { top: '#ffc4de', trim: '#ffffff', shorts: '#e8344e', stripe: '#e8344e', shoe: '#ff5fa8', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, dots: 1, art: 'heart', kick: 'mega' },
    core:  { top: '#ff5fa8', trim: '#ffffff', shorts: '#2b2230', stripe: '#2b2230', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', hoops: 1, sleeve: SKIN, tank: 1, crop: 1, skirt: 1, plain: 1, bun: 1, kick: 'socks' },
    stroll:{ top: '#cdb8f2', trim: '#ffffff', shorts: '#ffffff', stripe: '#ffffff', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, plain: 1, band: 1, art: 'star', kick: 'sneaker' },
    stroll2:{ top: '#fff3b0', trim: '#ffffff', shorts: '#5f8fd0', stripe: '#5f8fd0', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, plain: 1, shades: 1, art: 'heart', kick: 'mega' },
    park:  { top: '#f7b4d0', trim: '#ffffff', shorts: '#1f1a22', stripe: '#1f1a22', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, dots: 1, art: 'castle', ears: 'bows', bag: 'dots', kick: 'silver' },
    park2: { top: '#ffffff', trim: '#ffffff', shorts: '#1f1a22', stripe: '#1f1a22', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#e8344e', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, skirt: 1, dots: 1, art: 'mouse', ears: 'classic', bag: 'red', kick: 'runner' },
    park3: { top: '#4a464e', trim: '#ffffff', shorts: '#5f8fd0', stripe: '#7fa9dc', shoe: '#1f1a22', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', hoops: 1, sleeve: SKIN, tee: 1, tank: 1, art: 'princess', ears: 'tiara', bag: 'belt', kick: 'black' },
    day:   { top: '#fbe868', trim: '#fffbee', shorts: '#f3b3bd', stripe: '#fff3f1', shoe: '#c98f52', sole: '#ecd0a0', tread: '#c79c62', fluff: '#fcf5e4', hoops: 1, star: 1 },
    robe:  { top: '#ffb3d8', trim: '#ffffff', shorts: '#ffb3d8', stripe: '#ffb3d8', shoe: '#ffffff', sole: '#ffffff', tread: '#ddd', fluff: '#ffffff', robe: 1, towel: 1, pj: 0, hoops: 1 },
    sleepy:{ top: '#cdb8f2', trim: '#ffffff', shorts: '#cdb8f2', stripe: '#fff', shoe: '#ff9cc6', sole: '#ffd9e8', tread: '#ff7db3', fluff: '#ffffff', pj: 1 },
    party: { top: '#8f5be0', trim: '#8f5be0', shorts: '#2b2230', stripe: '#6d5a78', shoe: '#f4f1fa', sole: '#ffd34d', tread: '#e0a81e', fluff: '#ffffff', hoops: 1, sequins: 1, boa: 1 },
    party2:{ top: '#8f5be0', trim: '#8f5be0', shorts: '#2b2230', stripe: '#6d5a78', shoe: '#f4f1fa', sole: '#ffd34d', tread: '#e0a81e', fluff: '#ffffff', hoops: 1, sequins: 1, boa: 1, skirt: 1, stripes: 1 },
    sporty:{ top: '#ff8fbd', trim: '#ffffff', shorts: '#ffffff', stripe: '#ffc4de', shoe: '#ffffff', sole: '#ff5fa8', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, hoodie: 1, band: 1 },
    work:  { top: '#ff6fae', trim: '#ffffff', shorts: '#3d3850', stripe: '#5a5472', shoe: '#2f2a3d', sole: '#57506e', tread: '#7a7294', fluff: '#ffffff', hoops: 1, blazer: 1 },
    era:   { top: '#ff5fa8', trim: '#ff5fa8', shorts: '#ff5fa8', stripe: '#ffd34d', shoe: '#ffd34d', sole: '#e0a81e', tread: '#e0a81e', fluff: '#fff3c4', hoops: 1, sequins: 1, tall: 1, beads: 1 },
    focus: { top: '#ff8fbd', trim: '#ffffff', shorts: '#4a4358', stripe: '#6f6684', shoe: '#ffffff', sole: '#ffb3d1', tread: '#ff7db3', fluff: '#ff8fbd', hoops: 1, hoodie: 1, specs: 1 }
  };
  let F = FITS.day;
  // L and R: null is the resting pose (chin in hand, hand on knee); otherwise elbow x,y, wrist x,y, hand shape
  const ez = (p, a, b) => { const v = Math.max(0, Math.min(1, (p - a) / (b - a))); return v * v * (3 - 2 * v); }, lerp = (a, b, k) => a.map((v, i) => typeof v === 'number' ? v + (b[i] - v) * k : b[i]);
  const M = {
    // ---- cartoon in the real world: bg is the place behind her, tag is where the little time goes ----
    dizzy:  { bg: 'office', tag: [186, 292, .06], over: 1, orbit: 1, sign: 'laptop', fit: 'dizzy', sky: '#c9d8ea', say: ['too many', 'meetings'], eye: 'open', lids: 2, look: [0, 0], mouth: 'woozy', tilt: 0, L: [16, 950, 70, 640, 'open'], R: [930, 900, 776, 560, 'open'],
      act: (p, t) => ({ tilt: .085 * Math.sin(t * Math.PI), look: [.62 * Math.cos(t * Math.PI * 2), .5 * Math.sin(t * Math.PI * 2) + .12], lids: p > 2.4 && p < 3.3 ? 2 : 0 }) },
    yell:   { bg: 'office', tag: [202, 298, .06], yell: 1, fit: 'monday', sky: '#f7bfae', say: ['it is only', 'MONDAY?!'], eye: 'wide', look: [0, 0], mouth: 'tiny', tilt: 0 },
    shades: { bg: 'airport', tag: [44, 292, -.06], stand: 'shrug', bag: 1, fit: 'jet3', sky: '#cfe4ec', say: ['out of office', 'bye'], eye: 'open', lids: 2, look: [.7, .02], mouth: 'smirk', tilt: 0,
      act: p => ({ sh: 92 - 14 * (ez(p, 1.15, 1.45) - ez(p, 2.5, 2.8)), look: [p > 2.9 ? -.7 : .7, .02], tilt: .07 * (ez(p, 1.2, 1.5) - ez(p, 2.5, 2.8)) }) },
    hawaii: { bg: 'beach', tag: [42, 294, -.05], stand: 'surf', surf: 1, fit: 'beach', sky: '#ffd0a0', say: ['aloha', 'work who?'], eye: 'happy', look: [0, 0], mouth: 'grin', tilt: 0, act: p => p > 2.4 && p < 3.4 ? { eye: 'open', look: [-.8, 0], mouth: 'laugh' } : {} },
    disney: { bg: 'castle', tag: [200, 296, .05], stand: 'jump', works: 1, ox: -44, fit: 'park', sky: '#4b4a6b', say: ['happiest girl', 'on earth!'], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: 0, lightfloor: 1 },
    swoon:  { bg: 'kitchen', tag: [44, 294, -.05], stand: 'swoon', hearts: 1, fit: 'swoon', sky: '#f6c6d3', say: ["i'm", 'obsessed'], eye: 'hearts', look: [0, 0], mouth: 'laugh', tilt: 0,
      act: p => p < .75 ? { eye: 'open', look: [-.7, -.3], mouth: 'tiny' } : {} },
    play:   { play: 1, sky: '#fff0f6', eye: 'open', look: [0, 0], mouth: 'grin', tilt: 0 },
    day:    { story: 1, sky: '#fff0f6', eye: 'open', look: [0, 0], mouth: 'grin', tilt: 0 },
    side:   { sky: PEACH, eye: 'open', look: [.62, -.72], mouth: 'smirk', tilt: 0 },
    hi:     { stand: 'wave', sky: '#cfe4ec', say: ["hi, i'm", 'sammy!'], eye: 'open', look: [-.9, 0], mouth: 'grin', R: [1130, 800, 1190, 500, 'open'], tilt: 0, wave: 1 },
    yay:    { stand: 'dance', say: ["yes,", "i'm fun!"], fit: 'party2', sky: '#f6c6d3', eye: 'open', look: [.1, -.85], mouth: 'laugh', L: [110, 900, 10, 590, 'open'], R: [1120, 780, 1240, 470, 'open'], tilt: 0, dance: 1, stars: 1 },
    walk:   { bg: 'park', path: 1, tag: [44, 294, -.05], stand: 'walk', sky: '#9cc79a', say: ['just', 'strolling'], eye: 'open', look: [-.9, 0], mouth: 'smirk', tilt: 0 },
    jump:   { stand: 'jump', fit: 'sporty', sky: '#cfe4ec', say: ['boing', 'boing!'], eye: 'open', look: [.1, -.85], mouth: 'laugh', tilt: 0 },
    cry:    { fit: 'work', sky: '#c9d8ea', say: ['when can i', 'retire?'], eye: 'cry', look: [.05, -.45], mouth: 'wail', tilt: .02, sign: 'laptop', L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] },
    meet:   { fit: 'work', sky: '#c9d8ea', say: ['crying in', 'another meeting'], eye: 'cry', look: [.05, -.45], mouth: 'wail', tilt: .02, sign: 'laptop', L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] },
    era:    { stand: 'era', fit: 'era', sky: '#e6d6f5', say: ['in my', 'sammy era'], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: 0, stars: 1, bracelet: 1 },
    come:   { come: 1, stand: 'come', sky: '#cdebe0', say: ['um...', 'hello?'], eye: 'open', look: [0, 0], mouth: 'tiny', tilt: 0 },
    hang:   { chat: 'hang', stand: 'hang', sky: '#f8cfd4', say: ['just', 'hanging out'], eye: 'open', look: [.1, .1], mouth: 'grin', tilt: 0 },
    chat:   { chat: 'any', sky: '#dfd5ee', say: ["i'm", 'so bored'], eye: 'open', look: [.12, .1], mouth: 'smirk', tilt: 0 },
    desk:   { chat: 'work', fit: 'work', sky: '#c9d8ea', say: ['is work', 'over yet?'], eye: 'open', look: [.1, -.85], mouth: 'tiny', tilt: .02, sign: 'laptop', L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] },
    curse:  { chat: 'curse', fit: 'work', sky: '#f7bfae', say: ['fck', '******'], eye: 'open', lids: 1, look: [.75, 0], mouth: 'flat', tilt: .02, sign: 'laptop', rage: 1, L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] },
    love:   { chat: 'love', fit: 'work', sky: '#dbe8cd', say: ['i love work', 'i love work'], eye: 'wide', look: [0, 0], mouth: 'grin', tilt: 0, sign: 'laptop', lift: 1, L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] },
    mtg:    { chat: 'mtg', fit: 'work', sky: '#c9d8ea', say: ['sorry', "i'm fine"], eye: 'wide', look: [0, 0], mouth: 'hold', tilt: 0, sign: 'laptop', L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'], act: p => p < 1.3 ? { hum: 1 } : p < 3.4 ? { eye: 'happy', mouth: 'laugh', shake: 1, roll: 1, joy: 1 } : { eye: 'open', look: [.8, 0], hum: 1 } },
    five:   { fit: 'work', sky: '#ffe39a', say: ["it's 5,", 'byeee'], eye: 'happy', look: [.1, -.95], mouth: 'laugh', tilt: 0, L: [110, 900, 10, 590, 'open'], R: [1120, 780, 1240, 470, 'open'], act: (p, t) => p < .9 ? { eye: 'open', mouth: 'o', sign: 'laptop', L: [300, 1075, 420, 1215, 'fist'], R: [985, 1010, 900, 1200, 'fist'] } : { cheer: 1, party: 1, toss: p < 1.9 ? p - .9 : 0, L: [110, 900, 10 + 40 * Math.sin(t * Math.PI * 4), 590, 'open'], R: [1120, 780, 1240 + 40 * Math.sin(t * Math.PI * 4), 470, 'open'] } },
    friday: { stand: 'juice', fit: 'party', sky: '#f6c6d3', say: ["it's friday", 'bitch'], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: 0, stars: 1 },
    sunday: { fit: 'sleepy', sky: '#b7addf', say: ['work', 'tomorrow...'], eye: 'wide', look: [0, 0], mouth: 'hold', tilt: 0, act: p => ({ hum: p > 1.6 && p < 3.2 ? 1 : 0, sweat: 1 }) },
    concert:{ chat: 'concert', stand: 'concert', fit: 'era', sky: '#e6d6f5', say: ['this is', 'my song!'], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: 0, phones: 1, notes: 1 },
    poke:   { chat: 'poke', sky: '#cfe4ec', say: ['stop', "i can't"], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: 0, shake: 1, act: (p, t) => ({ roll: 2, joy: 1, R: [1010, 1010, 960, 1010 + 170 * Math.abs(Math.sin(t * Math.PI * 2)), 'open'] }) },
    knock:  { knock: 1, sky: '#cdebe0', say: ['hello?!', 'pay attention to me'], eye: 'open', look: [.12, .1], mouth: 'laugh', tilt: 0 },
    laugh:  { sky: '#dbe8cd', say: ['HA HA', "i'm dead"], eye: 'happy', look: [0, 0], mouth: 'laugh', tilt: .02, shake: 1 },
    shock:  { sky: '#f8cfd4', say: ['wait.', 'WHAT?!'], eye: 'wide', look: [0, 0], mouth: 'o', tilt: 0 },
    tongue: { fit: 'party', sky: '#dfd5ee', say: ['omg', "i'm dead"], eye: 'wink', look: [-.85, .1], mouth: 'tongue', R: [1130, 850, 1150, 590, 'peace'], tilt: .02 },
    sip:    { sky: '#dbe8cd', say: ['snack', 'break'], eye: 'open', look: [-.9, -.2], mouth: 'sip', R: [1010, 1080, 740, 900, 'grip'], tilt: 0, can: 1 },
    sleep:  { fit: 'sleepy', sky: '#4b4a6b', eye: 'shut', look: [0, 0], mouth: 'tiny', tilt: -.02, zzz: 1 },
    clock:  { say: ['big slay,', "it's..."], sky: '#cfe4ec', eye: 'open', look: [.1, .95], mouth: 'grin', tilt: .03, sign: 'clock' },
    timer:  { say: ['you', 'got this!'], fit: 'focus', sky: '#dbe8cd', eye: 'open', look: [.62, -.72], mouth: 'smirk', tilt: 0, sign: 'timer' },
    todo:   { say: ['to do', 'today'], sky: '#f8cfd4', eye: 'open', look: [-.6, .75], mouth: 'smirk', tilt: .03, sign: 'todo' }
  };
  let g, boil = 0;
  const hash = n => { const s = Math.sin(n * 127.1 + 11.3) * 43758.5453; return (s - Math.floor(s) - .5) * 2; };
  const PEN = 13, cache = {}, path = d => cache[d] || (cache[d] = new Path2D(d));
  const fill = (d, c, w = PEN) => { const p = path(d); g.fillStyle = c; g.fill(p); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(p); } };
  const pen = (d, w = PEN, c = INK) => { g.strokeStyle = c; g.lineWidth = w; g.stroke(path(d)); };
  const inside = (d, f) => { g.save(); g.clip(path(d)); f(); g.restore(); };
  const oval = (x, y, a, b, c, w = PEN, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fillStyle = c; g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };
  const seg = (a, w, c) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[2], a[3]); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  const text = (s, x, y, size, c = INK, al = 'center') => { g.font = size + "px 'Gochi Hand', cursive"; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const star = (x, y, r, c, a = 0, w = 0) => { g.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * .47 : r; g[i ? 'lineTo' : 'moveTo'](x + k * Math.sin(i * Math.PI / 5 + a), y - k * Math.cos(i * Math.PI / 5 + a)); } g.closePath(); g.fillStyle = c; g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };

  let clock = 0;
  // ---- up close, knocking on the glass (drawn in screen pixels) ----
  // things she says at random, second half in red
  const LINES = {
    hang: [['just', 'hanging out'], ['hang in', 'there!'], ["don't let", 'me fall!'], ['this is', 'my workout']],
    any: [["i'm", 'so bored'], ['did you', 'drink water?'], ['i need', 'a snack'], ['put on', 'taylor swift'], ['what are we', 'doing later?'], ['ok but', 'i look cute'], ["let's go", 'outside'], ['are you', 'ignoring me?']],
    mtg: [['sorry', "i'm fine"], ["don't make", 'me laugh'], ["i'm on mute", 'right?'], ['stay', 'serious']],
    concert: [['this is', 'my song!'], ['taylor', 'forever'], ['don toliver', 'forever'], ['front row', 'baby']],
    poke: [['stop', "i can't"], ["i can't", 'breathe'], ['HAHAHA', "i'm dead"], ['ok ok', 'STOP']],
    curse: [['fck', '******'], ['what the', 'fck******'], ['oh my fck', '******'], ['are you fcking', 'kidding me']],
    love: [["i'm so happy", "i'm so happy"], ['i love work', 'i love work'], ['yay', 'another meeting'], ['this is fine', "i'm fine"]],
    work: [['is work', 'over yet?'], ['is it', '5 yet?'], ['is it', 'friday yet?'], ['another', 'meeting?!'], ["let's", 'log off'], ['is it', 'lunch yet?']]
  }, atWork = d => d.getDay() % 6 > 0 && d.getHours() >= 9 && d.getHours() < 17;
  const NEAR = 2.6, KNOCKS = [.25, .6, .95, 2.25, 2.6, 2.95], cap = (a, w, c) => { seg(a, w + 4.4, INK); seg(a, w, c); };
  const hit = t => Math.max(...KNOCKS.map(k => Math.exp(-(((t % 4) - k) ** 2) / .006)));
  function palm(x, y) { // flat against the glass
    g.save(); g.translate(x, y); g.rotate(-.12); cap([-3, 26, -12, 90], 27, F.top); for (const o of [22, 28]) { seg([-17, o + 2, 15, o + 5], 5.4, INK); seg([-17, o + 2, 15, o + 5], 2.6, GOLD); }
    const f = [[-15, -4, -23, -27], [-5, -8, -8, -37], [6, -8, 9, -36], [15, -3, 23, -25], [15, 8, 34, -3]]; f.forEach(q => seg(q, 16.4, INK)); oval(0, 4, 21, 19, SKIN, 2.4); f.forEach(q => { seg(q, 11.8, SKIN); oval(q[2], q[3], 4.2, 5, '#e9bd94', 0); }); oval(-8, 11, 7, 6, '#e9bd94', 0); oval(9, 10, 6.5, 6, '#e9bd94', 0); g.restore();
  }
  function knuckles(x, y, h, t) {
    g.save(); g.translate(x + 5 * (1 - h), y + 9 * (1 - h)); g.scale(.86 + .3 * h, .86 + .3 * h); g.rotate(.1 - .12 * h);
    cap([5, 22, 24, 120], 31, F.top); for (const o of [25, 32]) { seg([-13, o + 5, 24, o - 2], 5.6, INK); seg([-13, o + 5, 24, o - 2], 2.8, GOLD); }
    oval(0, 4, 29, 23, SKIN, 2.4); for (const i of [0, 1, 2, 3]) cap([-22.5 + i * 15, -12 + Math.abs(i - 1.3) * 2, -21 + i * 14, 7], 13.4, SKIN);
    for (const i of [0, 1, 2, 3]) pen(`M${-26 + i * 15},${-9 + i % 3} q3.5,-3 7,0`, 1.6); cap([-25, 17, 6, 19], 12.6, SKIN); oval(7, 19, 5, 4.6, NAIL, 0); g.restore();
    const q = KNOCKS.map(k => (t % 4) - k).find(d => d > -.03 && d < .2); if (q === undefined) return; const o = 41 + 45 * Math.max(0, q); // little bang lines
    for (const a of [-2.75, -2.2, -1.65, -1.1, -.55]) { const L = [x + o * Math.cos(a), y + o * Math.sin(a) * .92, x + (o + 12) * Math.cos(a), y + (o + 12) * Math.sin(a) * .92]; seg(L, 7, INK); seg(L, 3.4, GOLD); }
  }
  const nail = (x, y, a, b) => oval(x, y, a * 1.25, b * 1.25, NAIL, 0);

  // ---- head ----
  function hairBack() {
    fill('M440,42 C340,38 262,92 170,168 C92,244 50,330 42,500 C32,620 100,684 112,780 C114,860 78,930 90,1010 C108,1080 146,1124 145,1200 C144,1256 114,1290 132,1360 L1010,1300 C1040,1200 1080,1130 1058,1066 C1036,1030 1030,1004 1042,960 C1046,896 990,872 962,810 C960,744 936,716 930,650 C930,592 888,560 878,500 C872,384 792,330 780,272 C756,120 640,44 440,42 Z', HAIR);
    for (const d of ['M88,576 C92,650 160,700 166,776 C168,810 156,836 148,856', 'M182,700 C196,760 214,810 206,870 C196,940 200,1000 216,1040 C224,1070 224,1090 216,1108', 'M134,932 C124,1010 160,1044 184,1090 C194,1116 188,1130 180,1144', 'M752,390 C784,436 806,480 804,542', 'M818,436 C842,480 830,530 852,572 C866,596 872,612 874,630', 'M740,494 C742,560 764,604 806,640', 'M758,796 C780,840 812,870 822,912', 'M830,784 C838,870 904,910 920,980 C924,1030 922,1050 942,1082', 'M900,764 C900,850 960,890 976,990', 'M404,1112 C410,1170 428,1210 428,1268']) pen(d, 10, SHINE);
  }
  const FACE = 'M104,400 C108,520 150,592 215,665 C280,740 360,774 460,772 C560,764 640,700 676,620 C706,560 716,510 712,400 C640,240 480,140 330,140 C220,160 130,280 104,400 Z';
  function head(m, look, blink, t) {
    fill(FACE, SKIN);
    pen('M368,520 C342,506 320,520 320,542 C320,568 340,574 364,562', 12);
    mouth(m.mouth, t);
    if (!F.towel) {
    fill('M352,146 C300,150 230,120 210,136 C120,210 70,320 56,440 C74,440 92,434 106,424 C170,300 280,280 352,146 Z', HAIR, 11);
    fill('M300,120 C330,176 440,232 520,268 C590,306 660,360 724,390 C752,380 776,330 772,270 C748,130 640,60 440,54 C360,54 310,84 300,120 Z', HAIR, 11);
    for (const d of ['M262,130 C236,210 180,280 90,350', 'M396,132 C470,214 560,262 680,284', 'M466,104 C540,112 590,164 660,208', 'M632,136 C700,170 742,220 744,298']) pen(d, 10, SHINE);
    }
    fill('M664,412 C684,392 726,408 724,448 C720,486 692,488 672,474 Z', SKIN, 0); pen('M656,428 C668,398 722,400 724,446 C722,488 690,486 672,472', 12);
    eyes(m, look, blink); if (F.towel) towel(); if (m.foam) foam(m.foam); if (F.shades) shades(); if (F.ears) ears(); if (F.flower) flower(740, 300, 1.25); if (m.eye === 'cry') tears(); if (m.joy) joy(); if (m.sweat) drip(640, 330 + 90 * ((clock / 2) % 1), 26 * Math.min(1, 6 * ((clock / 2) % 1))); if (F.specs) specs(); if (F.pj) mask(); if (F.band && !F.shades) { pen('M120,322 C230,250 330,214 420,226 C560,250 680,300 770,316', 58); pen('M120,322 C230,250 330,214 420,226 C560,250 680,300 770,316', 36, '#ff5fa8'); } if (F.hoops) hoop(728, 556, 64, 70); else oval(700, 500, 15, 15, GOLD, 9); if (m.phones) { const d = 'M196,250 C230,20 660,-10 724,330'; pen(d, 62); pen(d, 36, '#ff5fa8'); oval(716, 420, 70, 92, '#ff5fa8', 13); oval(724, 420, 36, 54, '#ffc4de', 9); }
  }
  function specs() { // round reading glasses
    for (const w of [26, 11]) { g.strokeStyle = w > 20 ? INK : '#ff5fa8'; g.lineWidth = w; for (const [x, y, a, b] of [[262, 432, 92, 104], [440, 405, 109, 117]]) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(549, 400); g.lineTo(664, 424); g.stroke(); }
  }
  function mask() { // sleep mask pushed up on the forehead
    pen('M112,330 C180,290 210,250 250,236', 44); pen('M112,330 C180,290 210,250 250,236', 22, '#ff7db3'); pen('M640,250 C690,280 730,310 776,330', 44); pen('M640,250 C690,280 730,310 776,330', 22, '#ff7db3');
    fill('M232,214 C300,150 380,150 440,176 C510,140 610,150 652,214 C690,290 640,336 570,330 C510,326 480,290 446,288 C410,292 380,334 320,334 C250,332 200,286 232,214 Z', '#ff9cc6');
    for (const [x, y] of [[330, 246], [556, 240]]) { pen(`M${x - 54},${y - 8} C${x - 26},${y + 30} ${x + 26},${y + 30} ${x + 54},${y - 8}`, 11); for (const q of [-.6, 0, .6]) pen(`M${x + q * 50},${y + 20 - Math.abs(q) * 14} L${x + q * 66},${y + 46 - Math.abs(q) * 18}`, 9); }
  }
  function hoop(x, y, a, b) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.strokeStyle = INK; g.lineWidth = 42; g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 19; g.stroke(); }
  function eyes(m, look, blink) {
    const kind = blink && m.eye === 'open' ? 'shut' : m.eye;
    [[262, 432, 84, 96], [438, 405, 101, 109]].forEach(([x, y, a, b], i) => {
      const k = kind === 'wink' ? (i ? 'happy' : 'open') : kind, s = i ? 1 : -1;
      if (k === 'open' || k === 'wide') {
        oval(x, y, a, b, WHITE); g.save(); g.beginPath(); g.ellipse(x, y, a - 4, b - 4, 0, 0, 7); g.clip();
        if (k === 'wide') { const q = clock % 4, j = m.lift && q > 1.4 && q < 3.6 ? 9 : 0; oval(x + j * Math.sin(clock * Math.PI * 7.5 + i * 2), y + j * Math.sin(clock * Math.PI * 5.5 + i), 15, 16, INK, 0); } else oval(x + look[0] * (a - 20), y + look[1] * (b - 18), 33, 28, INK, 0, .5);
        const p = clock % 4, up = m.lids === 1 && p > 1.3 && p < 2.9 ? Math.sin((p - 1.3) / 1.6 * Math.PI) : 0, lid = y - b * ((m.lids === 2 ? (F.shades ? .32 : .1) : .3) + .5 * up); // half shut, lifting while she rolls her eyes
        if (m.lids) { g.fillStyle = SKIN; g.fillRect(x - a, y - b, 2 * a, lid - y + b); }
        g.restore();
        if (m.lids) { const w = a * Math.sqrt(1 - ((lid - y) / b) ** 2); pen(`M${x - w},${lid} Q${x},${lid - 6} ${x + w},${lid}`, 15); }
        const L = i ? [[.42, -.9, 12, -50], [.62, -.78, 26, -46], [.8, -.6, 38, -36]] : [[-.36, -.93, -10, -50], [-.58, -.81, -24, -46], [-.78, -.62, -36, -36]];
        if (m.lids === 2 && F.shades) for (const q of i ? [.45, .7, .92] : [-.45, -.7, -.92]) pen(`M${x + a * q},${lid + 3} q${q * 16},-14 ${q * 34},-${44 - 12 * Math.abs(q)}`, 10);
        if (!m.lids) for (const [p, q, u, v] of L) pen(`M${x + a * p},${y + b * q} Q${x + a * p + u * .8},${y + b * q + v * .4} ${x + a * p + u},${y + b * q + v}`, 10);
      } else if (k === 'hearts') { // popping out and beating
        const p = m.hp ?? clock % 4, q = Math.min(1, Math.max(0, (p - .75) / .35)), z = q < 1 ? q * (1 + .55 * Math.sin(q * Math.PI)) : 1 + .1 * Math.max(0, Math.sin(clock * Math.PI * 4)), r = (i ? 112 : 98) * z;
        heart(x + s * 6, y - 4, r, '#ff2f62'); g.strokeStyle = INK; g.lineWidth = 14; g.stroke(); oval(x + s * 6 - r * .5, y - r * .42, r * .2, r * .13, WHITE, 0, -.6);
      } else if (k === 'cry') {
        oval(x, y, a, b, WHITE); g.save(); g.beginPath(); g.ellipse(x, y, a - 5, b - 5, 0, 0, 7); g.clip(); oval(x + look[0] * a, y + look[1] * (b - 40), 40, 40, INK, 0); oval(x + look[0] * a - 12, y + look[1] * (b - 40) - 14, 12, 12, WHITE, 0);
        const lv = 34 + 7 * Math.sin(clock * Math.PI + i * 2); g.beginPath(); g.moveTo(x - a, y + lv); g.quadraticCurveTo(x, y + lv + 18 * Math.sin(clock * Math.PI * 2 + i), x + a, y + lv); g.lineTo(x + a, y + b); g.lineTo(x - a, y + b); g.closePath(); g.fillStyle = '#7cc4f2'; g.fill(); g.restore();
        pen(i ? `M${x - 58},${y - b - 34} C${x - 20},${y - b - 44} ${x + 40},${y - b - 22} ${x + 74},${y - b + 6}` : `M${x + 52},${y - b - 34} C${x + 14},${y - b - 40} ${x - 40},${y - b - 14} ${x - 66},${y - b + 14}`, 17);
      } else if (k === 'happy') { pen(`M${x - a * .8},${y + 30} C${x - a * .5},${y - 60} ${x + a * .5},${y - 60} ${x + a * .8},${y + 30}`, 17); pen(`M${x + s * a * .72},${y + 4} L${x + s * a * 1.02},${y - 22}`, 10); }
      else { pen(`M${x - a * .8},${y + 6} C${x - a * .5},${y + 62} ${x + a * .5},${y + 62} ${x + a * .8},${y + 6}`, 16); for (const q of [-.5, 0, .5]) pen(`M${x + a * q},${y + 46 - Math.abs(q) * 22} L${x + a * q * 1.35},${y + 82 - Math.abs(q) * 26}`, 10); }
    });
  }
  function mouth(k, t) {
    const lips = 'M398,682 C396,650 412,640 428,642 C436,644 440,650 443,655 C446,636 462,626 478,630 C498,636 506,652 500,664 C480,684 440,682 398,682 Z';
    if (k === 'woozy') { const w = 9 * Math.sin(clock * Math.PI * 2); pen(`M352,${664 + w} C378,${622 - w} 402,${634 + w} 420,${664} C438,${694 - w} 462,${690 + w} 478,${654} C494,${622 + w} 522,${622 - w} 548,${640 + w}`, 17); pen('M548,622 C560,630 562,646 554,658', 10); }
    else if (k === 'smirk') { fill(lips, LIP, 10); pen('M390,686 C430,684 470,668 500,646 C522,626 540,606 544,580', 11); pen('M518,577 C534,585 550,583 562,577', 11); }
    else if (k === 'grin') { fill('M352,622 C420,650 510,630 570,574 C574,650 520,706 452,706 C396,704 360,670 352,622 Z', WHITE); pen('M366,668 C390,712 440,722 480,714 C520,704 552,672 566,634', 15, LIP); pen('M340,630 C350,626 358,618 362,608', 10); pen('M560,562 C572,566 582,576 584,588', 10); }
    else if (k === 'laugh') { const d = 'M348,612 C420,642 510,622 576,566 C584,650 530,722 456,722 C392,720 352,672 348,612 Z', o = 1 + .05 * Math.sin(t * 13); g.save(); g.translate(0, 610); g.scale(1, o); g.translate(0, -610); fill(d, '#6e1f29', 0); inside(d, () => { fill('M330,590 L590,540 L590,604 C520,660 420,672 340,644 Z', WHITE, 0); oval(464, 726, 60, 32, '#e0808a', 0); }); pen(d); g.restore(); }
    else if (k === 'hold') { const w = 7 * Math.sin(clock * Math.PI * 6); oval(330, 600, 40, 26, '#e58f86', 0); oval(560, 566, 44, 28, '#e58f86', 0); pen(`M374,${668 + w} C400,${640 - w} 424,${690 + w} 450,${660 - w} C476,${634 + w} 500,${680 - w} 536,${640 + w}`, 15); } // trying so hard not to
    else if (k === 'flat') { pen('M372,664 C410,650 450,650 486,656 C516,660 538,672 552,692', 14); pen('M540,700 C552,700 562,694 568,684', 10); pen('M428,700 C444,706 462,706 478,702', 9); } // not impressed
    else if (k === 'o') { oval(446, 660, 44, 54, LIP, 12); oval(446, 660, 23, 34, '#5a1a22', 9); }
    else if (k === 'wail') { const w = 7 * Math.sin(clock * Math.PI * 3), d = `M360,${706 + w} C366,640 420,606 470,604 C524,604 560,628 570,${672 - w} C530,${668 + w} 500,${680 - w} 470,${686 + w} C430,${690 - w} 392,${700 + w} 360,${706 + w} Z`; g.fillStyle = '#6e1f29'; g.fill(new Path2D(d)); g.strokeStyle = INK; g.lineWidth = 13; g.stroke(new Path2D(d)); oval(476, 662, 40, 14, '#e0808a', 0); }
    else if (k === 'sip') oval(486, 656, 28, 24, LIP, 11);
    else if (k === 'tiny') oval(446, 656, 28 + 5 * Math.sin(t * 1.6), 22 + 5 * Math.sin(t * 1.6), LIP, 11);
    else if (k === 'tongue') { fill('M436,674 C460,680 490,668 510,652 C536,696 526,736 498,740 C464,742 438,712 436,674 Z', '#e8848f', 11); pen('M478,684 C484,698 488,708 488,718', 8); pen('M352,634 C410,690 510,672 566,582', 13); pen('M542,578 C558,582 572,580 582,574', 11); }
  }

  const drip = (X, Y, s) => { if (s < 2) return; g.beginPath(); g.moveTo(X, Y - s * 1.7); g.bezierCurveTo(X + s * .5, Y - s * .7, X + s, Y - s * .2, X + s, Y + s * .3); g.arc(X, Y + s * .3, s, 0, Math.PI); g.bezierCurveTo(X - s, Y - s * .2, X - s * .5, Y - s * .7, X, Y - s * 1.7); g.fillStyle = '#8fd0f7'; g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); };
  function joy() { // laughing so hard she cries
    for (let i = 0; i < 6; i++) { const q = (clock * 1.5 + i / 6) % 1, d = i % 2 ? 1 : -1; drip((d > 0 ? 560 : 180) + d * q * 150, 450 - 160 * q + 330 * q * q, 24 * Math.min(1, 5 * q, 5 * (1 - q))); }
  }
  function tears() { // two streams down the cheeks and drops that fall off the chin
    const T = '#8fd0f7';
    [[232, 512, 250, 690], [474, 502, 566, 690]].forEach(([x, y, u, v], i) => {
      const w = 6 * Math.sin(clock * Math.PI * 2 + i * 2), d = new Path2D(`M${x - 34},${y} C${x - 30 + w},${y + 60} ${u - 38 - w},${v - 70} ${u - 26},${v} C${u - 20},${v + 26} ${u + 26},${v + 24} ${u + 28},${v - 4} C${u + 34 - w},${v - 70} ${x + 40 + w},${y + 60} ${x + 36},${y - 2} Z`);
      g.fillStyle = T; g.fill(d); g.strokeStyle = INK; g.lineWidth = 11; g.stroke(d); const p = (clock + i * .4) % 1; g.save(); g.clip(d); oval(x + (u - x) * p, y + (v - y) * p, 11, 28, WHITE, 0); g.restore();
      for (let k = 0; k < 2; k++) { const q = (clock * .75 + k / 2 + i * .25) % 1, X = u + (i ? 34 : -44) * q, Y = v + 24 + q * q * 300, s = 24 * Math.min(1, q * 5); if (q > .92) continue; g.beginPath(); g.moveTo(X, Y - s * 1.7); g.bezierCurveTo(X + s * .5, Y - s * .7, X + s, Y - s * .2, X + s, Y + s * .3); g.arc(X, Y + s * .3, s, 0, Math.PI); g.bezierCurveTo(X - s, Y - s * .2, X - s * .5, Y - s * .7, X, Y - s * 1.7); g.fillStyle = T; g.fill(); g.strokeStyle = INK; g.lineWidth = 10; g.stroke(); }
    });
  }

  // ---- body: yellow cardigan, yellow tee, pink shorts, Uggs ----
  // bunny slippers, for every pair of pjs
  function bunnyFace(x, y, s, r, w = 0) { // seen from the front: a round fluffy bunny with long ears
    g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
    for (const [ex, a] of [[-52, -.2 - w], [52, .3 + w]]) { g.save(); g.translate(ex, -92); g.rotate(a); oval(0, -92, 40, 104, '#ffffff', 13); oval(0, -84, 19, 74, '#ff8cc4', 0); g.restore(); }
    fill('M-150,20 C-166,-22 -146,-52 -128,-62 C-126,-94 -92,-116 -66,-108 C-40,-134 30,-136 60,-110 C92,-118 126,-94 128,-64 C150,-50 168,-20 150,20 C164,56 140,100 104,104 C70,130 -70,130 -104,104 C-140,98 -164,58 -150,20 Z', '#ffffff');
    for (const e of [-1, 1]) { oval(e * 54, -8, 15, 19, INK, 0); oval(e * 54 - 5, -15, 5.5, 6, '#ffffff', 0); oval(e * 92, 34, 24, 15, '#ffc4de', 0); }
    oval(0, 26, 20, 14, '#ff5fa8', 8); pen('M0,42 L0,56 M0,56 C-8,72 -30,72 -36,58 M0,56 C8,72 30,72 36,58', 9); g.restore();
  }
  function legs() {
    const RL = 'M1000,1240 C1060,1160 1110,1110 1180,1086 C1280,1050 1400,1034 1480,1046 C1534,1062 1544,1104 1526,1144 C1500,1200 1430,1244 1356,1262 L1240,1262 L1150,1262 C1100,1300 1040,1310 1000,1240 Z'; fill(RL, SKIN);
    pen('M1204,1198 C1262,1186 1304,1142 1356,1112', 11);
    if (F.pj) bunnyFace(1296, 1410, 1.02, .1, .07 * Math.sin(clock * Math.PI)); else {
    fill('M1088,1286 C1130,1252 1170,1238 1212,1238 C1300,1238 1384,1254 1432,1286 C1492,1322 1506,1372 1496,1422 C1480,1500 1430,1542 1340,1543 L1200,1480 L1100,1300 Z', F.shoe); pen('M1196,1262 C1290,1262 1400,1280 1444,1366', 10); pen('M1468,1378 C1472,1420 1464,1450 1446,1474', 10);
    const S = 'M1072,1350 C1070,1300 1090,1284 1130,1288 C1200,1292 1290,1300 1350,1322 C1412,1350 1432,1400 1426,1450 C1420,1512 1380,1542 1330,1541 C1250,1536 1150,1500 1100,1440 C1080,1412 1072,1380 1072,1350 Z'; fill(S, F.sole);
    inside(S, () => { for (let i = 0; i < 7; i++) { const x = 1108 + i * 50; pen(`M${x},${1300 + i * 6} q-16,28 0,54 q16,28 0,54 q-16,28 0,54 q16,28 0,54`, 8, F.tread); } }); pen(S);
    fill('M1190,1222 C1186,1200 1214,1190 1230,1202 C1246,1184 1274,1190 1282,1206 C1304,1196 1328,1212 1322,1234 C1330,1256 1304,1268 1288,1258 C1272,1274 1246,1270 1236,1256 C1214,1266 1190,1248 1190,1222 Z', F.fluff, 11);
    }
    const LL = 'M132,1322 C88,1346 92,1402 118,1442 C150,1500 210,1531 320,1533 C430,1531 560,1512 640,1496 L800,1468 L800,1360 L600,1296 L400,1288 C300,1284 200,1292 132,1322 Z'; fill(LL, SKIN);
    pen('M240,1330 C360,1336 520,1356 660,1380 C710,1384 750,1380 790,1366', 11);
    const P = 'M306,1290 C294,1306 294,1324 302,1336 C420,1342 540,1356 652,1380 C706,1386 748,1370 776,1330 L862,1256 C930,1240 1000,1250 1056,1296 C1092,1284 1126,1264 1164,1232 C1180,1190 1172,1130 1144,1082 C1090,1100 1070,1140 1010,1190 C960,1190 930,1150 905,1110 L590,1240 L520,1296 C450,1292 380,1286 306,1290 Z'; fill(P, F.shorts);
    inside(P, () => { for (const d of ['M300,1312 C420,1312 560,1330 700,1356', 'M420,1290 C540,1296 660,1316 770,1330', 'M600,1290 C700,1296 780,1280 860,1220', 'M740,1360 C800,1290 860,1240 940,1200', 'M900,1130 C960,1200 1060,1230 1180,1190', 'M1040,1190 C1090,1190 1140,1170 1180,1140', 'M900,1180 C970,1240 1060,1262 1160,1226']) pen(d, 11, F.stripe); }); pen(P);
    if (F.pj) return bunnyFace(930, 1412, .96, -.06, -.07 * Math.sin(clock * Math.PI));
    fill('M786,1352 C796,1272 850,1246 930,1248 C1006,1250 1048,1258 1050,1300 C1048,1372 1052,1440 1032,1500 C980,1526 900,1526 858,1506 C816,1486 788,1440 786,1352 Z', F.shoe);
    fill('M1010,1254 C1052,1254 1074,1276 1072,1310 C1070,1380 1072,1450 1052,1500 C1044,1522 1010,1526 992,1518 C1024,1470 1022,1330 1010,1254 Z', F.sole, 11);
    pen('M936,1298 C942,1360 926,1420 910,1474', 10); pen('M980,1310 C984,1360 968,1410 966,1460', 10);
    fill('M752,1346 C724,1352 722,1386 740,1396 C718,1410 724,1442 744,1450 C734,1476 762,1496 786,1486 C814,1496 834,1470 820,1448 C840,1432 836,1402 818,1392 C836,1370 820,1340 794,1346 C782,1336 764,1336 752,1346 Z', F.fluff, 11);
  }
  const TORSO = 'M462,784 C452,880 432,950 412,1010 C428,1120 470,1200 526,1272 C670,1272 800,1220 896,1134 C884,1080 874,1030 862,990 C784,930 734,860 714,770 L672,680 C632,690 602,708 578,734 Z';
  const heart = (x, y, r, c) => { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * .1, x - r * .8, y - r * 1.2, x, y - r * .35); g.bezierCurveTo(x + r * .8, y - r * 1.2, x + r * 1.7, y - r * .1, x, y + r); g.fillStyle = c; g.fill(); };
  function torso() {
    if (F.star) return cardigan();
    fill('M470,1180 C480,1230 504,1276 540,1312 C690,1312 830,1258 922,1166 L890,1080 Z', F.top, 11); fill(TORSO, F.top);
    if (F.sequins) inside(TORSO, () => { for (let r = 0; r < 14; r++) for (let c = 0; c < 13; c++) { const x = 416 + c * 42 + (r % 2) * 21, y = 740 + r * 42, k = Math.sin(clock * Math.PI + r * 2.1 + c * 3.7); oval(x, y, 10, 10, k > .55 ? '#ffffff' : (r + c) % 2 ? '#c9a5ff' : '#ff9cd0', 0); } });
    if (F.sequins) { pen(TORSO); fill('M466,768 C470,800 480,824 512,824 C560,818 584,780 580,722 Z', SKIN, 11); }
    if (F.blazer) {
      fill('M466,768 C474,850 520,980 580,1120 C604,960 606,830 622,700 L580,722 C590,792 556,824 512,824 C482,824 470,800 466,768 Z', WHITE, 11); fill('M466,768 C470,800 480,824 512,824 C560,818 584,780 580,722 Z', SKIN, 11);
      fill('M462,772 C474,860 524,1000 580,1120 C530,1060 476,1010 446,972 L486,930 L440,900 Z', F.top, 11); fill('M622,700 C640,820 624,990 580,1120 C640,1060 690,1010 724,950 L680,920 L722,880 C690,820 650,750 622,700 Z', F.top, 11);
    }
    if (F.pj) {
      inside(TORSO, () => { for (const [x, y] of [[470, 960], [500, 1120], [700, 860], [740, 1010], [690, 1160], [820, 1080], [610, 1220]]) heart(x, y, 20, '#ff7db3'); });
      fill('M466,768 C470,800 500,850 540,880 C570,850 592,790 580,722 Z', SKIN, 0); fill('M462,772 C474,820 500,856 540,884 L486,930 C458,890 448,830 462,772 Z', WHITE, 11); fill('M582,720 C592,790 572,850 540,884 L632,900 C660,840 650,760 622,700 Z', WHITE, 11);
      pen('M540,884 C556,1020 590,1150 640,1262', 11); for (const [x, y] of [[582, 960], [604, 1060], [636, 1160]]) oval(x, y, 13, 13, WHITE, 8);
    }
    if (F.hoodie) {
      fill('M466,768 C470,800 480,824 512,824 C560,818 584,780 580,722 Z', SKIN, 0); fill('M448,776 C450,850 480,890 530,886 C600,876 660,800 668,690 C640,690 610,704 584,724 C580,780 556,820 516,826 C484,826 468,800 466,762 Z', F.top);
      pen('M516,884 C512,930 520,960 514,1000', 10, WHITE); pen('M580,860 C590,900 586,930 596,966', 10, WHITE); fill('M500,1130 C590,1120 690,1080 760,1030 C790,1080 800,1130 806,1180 C720,1226 630,1246 540,1250 Z', F.top, 11); heart(650, 1000, 34, WHITE);
    }
  }
  // a fluffy pink feather boa round the neck, both ends hanging down
  function boa(sway, path) {
    const K = path || [[250, 1230], [300, 1120], [366, 1010], [420, 900], [476, 836], [548, 838], [622, 790], [700, 760], [780, 830], [836, 940], [890, 1050], [930, 1160], [946, 1270]], P = [];
    for (let i = 0; i < K.length - 1; i++) for (let j = 0; j < 3; j++) { const k = (i + j / 3), h = Math.abs(k - 6) / 6; P.push([K[i][0] + (K[i + 1][0] - K[i][0]) * j / 3 + sway * 46 * h * h, K[i][1] + (K[i + 1][1] - K[i][1]) * j / 3]); }
    const tuft = (x, y, i, w, c, len) => { for (let k = 0; k < 9; k++) { const a = k * .698 + i * 1.9 + .12 * Math.sin(clock * Math.PI + i), l = len * (1 + .22 * hash(i * 9 + k)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .6 * Math.cos(a - .3), y + l * .6 * Math.sin(a - .3), x + l * Math.cos(a), y + l * Math.sin(a)); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } };
    P.forEach(([x, y], i) => tuft(x, y, i, 40, INK, 62)); P.forEach(([x, y], i) => tuft(x, y, i, 19, '#ff5fa8', 60)); P.forEach(([x, y], i) => tuft(x, y, i + 40, 8, i % 2 ? '#ffb3d8' : '#ff8cc4', 44));
  }
  function cardigan() {
    fill('M470,1180 C480,1230 504,1276 540,1312 C690,1312 830,1258 922,1166 L890,1080 Z', F.trim, 11);
    fill('M462,784 C452,880 432,950 412,1010 C428,1120 470,1200 526,1272 C670,1272 800,1220 896,1134 C884,1080 874,1030 862,990 C784,930 734,860 714,770 L672,680 C632,690 602,708 578,734 Z', F.top);
    fill('M466,768 C470,800 480,824 512,824 C560,818 584,780 580,722 Z', SKIN, 0); pen('M464,776 C468,812 486,832 514,832 C566,826 592,784 586,728', 34); pen('M464,776 C468,812 486,832 514,832 C566,826 592,784 586,728', 13, F.trim);
    pen('M478,826 C520,930 590,930 626,716', 18); pen('M478,826 C520,930 590,930 626,716', 7.5, GOLD); star(556, 908, 34, GOLD, -.1, 9);
    // cardigan fronts
    fill('M462,784 C452,880 432,950 412,1010 C426,1110 456,1176 498,1236 C520,1256 550,1262 572,1256 C536,1130 500,980 486,826 C472,816 464,802 462,784 Z', F.top);
    fill('M672,680 C652,684 634,692 618,702 C640,860 690,1060 776,1228 C830,1212 880,1176 914,1140 C906,1080 886,1030 862,990 C784,930 734,860 714,770 Z', F.top);
    pen('M764,1198 C814,1184 864,1150 902,1112', 9);
  }
  const bangle = (x1, y1, x2, y2) => { seg([x1, y1, x2, y2], 27, INK); seg([x1, y1, x2, y2], 12, GOLD); };
  function armKnee() {
    fill('M1095,1064 C1040,1054 980,1080 965,1140 C956,1182 966,1212 986,1206 C992,1228 1032,1234 1052,1216 C1072,1216 1102,1212 1110,1186 C1112,1150 1118,1118 1186,1088 L1176,1000 L1098,1000 Z', SKIN);
    pen('M1040,1080 C1000,1110 984,1152 994,1204', 11); pen('M1086,1076 C1050,1100 1040,1150 1056,1212', 11);
    for (const [x, y, i] of [[977, 1184, 0], [1022, 1212, 1], [1086, 1192, 2]]) nail(x, y, 9, 12);
    bangle(1096, 1046, 1178, 1052); bangle(1100, 1014, 1174, 1018);
    fill('M700,672 C800,668 950,640 1050,620 C1120,612 1184,618 1214,636 C1222,720 1206,800 1194,880 C1184,930 1178,970 1176,1000 L1096,994 C1108,930 1124,870 1121,800 C1118,740 1116,712 1112,700 C1000,700 850,746 736,772 C690,760 668,716 672,680 Z', F.top);
    pen('M1112,700 C1114,690 1120,680 1129,667', 11); pen('M1100,968 C1126,974 1156,978 1180,976', 9);
  }
  function armChin() {
    fill('M286,836 C262,880 252,940 248,1010 C242,1110 240,1200 242,1280 C254,1310 290,1306 304,1290 L410,900 L392,836 Z', F.top);
    fill('M388,830 L376,884 L456,900 C468,850 474,810 468,778 Z', SKIN); bangle(384, 868, 458, 880);
    fill('M372,890 C350,950 316,1000 295,1060 C262,1124 252,1200 262,1264 C272,1312 310,1306 322,1285 C350,1190 386,1080 415,1010 C434,960 446,930 454,904 Z', F.top); pen('M364,912 C390,926 420,932 446,930', 9);
    const H = 'M385,770 C388,720 378,690 358,690 C338,694 336,720 336,750 C336,776 330,784 322,778 C312,770 314,745 312,720 C308,680 300,664 284,664 C274,664 264,674 260,684 C252,664 240,660 232,662 C212,668 210,690 212,720 C208,770 225,800 262,822 C300,836 350,834 392,838 C424,838 462,826 468,782 C440,768 412,770 402,784 C392,792 386,785 385,770 Z'; fill(H, SKIN); pen('M260,684 C258,720 264,760 281,788', 11);
    for (const [x, y, i] of [[234, 684, 0], [285, 688, 1], [359, 712, 2]]) nail(x, y, 11, 13);
  }
  const seg2 = (p, w, c) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  function raised(a, s) { // a slim sleeve and hand for waves and cheers
    const S = a[6] || (s < 0 ? [452, 850] : [716, 734]), E = [a[0], a[1]], W = [a[2], a[3]], l = Math.hypot(W[0] - E[0], W[1] - E[1]), u = [(W[0] - E[0]) / l, (W[1] - E[1]) / l], n = [-u[1], u[0]], C = [W[0] - u[0] * 92, W[1] - u[1] * 92];
    seg2([E, W], 92, INK); seg2([E, W], 66, SKIN);
    if (F.beads) [34, 62, 90, 118].forEach((o, i) => { const b = [W[0] - u[0] * o, W[1] - u[1] * o], c = ['#6fcdf2', '#ffd34d', '#8f5be0', '#7ed08a'][i]; seg([b[0] - n[0] * 42, b[1] - n[1] * 42, b[0] + n[0] * 42, b[1] + n[1] * 42], 27, INK); seg([b[0] - n[0] * 42, b[1] - n[1] * 42, b[0] + n[0] * 42, b[1] + n[1] * 42], 17, c); });
    else for (const o of F.robe ? [] : [38, 68]) { const b = [W[0] - u[0] * o, W[1] - u[1] * o]; bangle(b[0] - n[0] * 38, b[1] - n[1] * 38, b[0] + n[0] * 38, b[1] + n[1] * 38); }
    const p1 = [E[0] - (E[0] - S[0]) * .1, E[1] - (E[1] - S[1]) * .1], p2 = [E[0] + u[0] * l * .1, E[1] + u[1] * l * .1], draw = (w, c, cap) => { g.beginPath(); g.moveTo(...S); g.lineTo(...p1); g.quadraticCurveTo(...E, ...p2); g.lineTo(...C); g.lineCap = cap; g.strokeStyle = c; g.lineWidth = w; g.stroke(); g.lineCap = 'round'; };
    draw(122, INK, 'round'); draw(96, F.sleeve || F.top, 'round');
    if (F.tee) { const q = [S[0] + (E[0] - S[0]) * .66, S[1] + (E[1] - S[1]) * .66], d = Math.hypot(q[0] - S[0], q[1] - S[1]), v = [(q[0] - S[0]) / d, (q[1] - S[1]) / d]; g.lineCap = 'butt'; seg([...S, q[0] + v[0] * 13, q[1] + v[1] * 13], 152, INK); seg([...S, ...q], 126, F.top); g.lineCap = 'round'; oval(S[0], S[1], 61, 61, F.top, 0); }
    const h = [W[0] + u[0] * 34, W[1] + u[1] * 34], ang = Math.atan2(u[1], u[0]) + (a[5] || 0), set = { open: [[-.5, 128], [-.16, 146], [.17, 142], [.5, 122], [s * -1.3, 100]], peace: [[-.22, 156], [.2, 156]], grip: [], fist: [[-.4, 84], [0, 92], [.4, 84]] }[a[4]];
    const f = set.map(([r, k]) => [h[0], h[1], h[0] + k * Math.cos(ang + r), h[1] + k * Math.sin(ang + r)]);
    f.forEach(q => seg(q, 62, INK)); oval(h[0], h[1], 62, 58, SKIN); f.forEach((q, i) => { seg(q, 36, SKIN); nail(q[2], q[3], 13, 13); });
    if (a[4] === 'peace') pen(`M${h[0] - 30},${h[1] - 4} C${h[0] - 6},${h[1] + 10} ${h[0] + 20},${h[1] + 6} ${h[0] + 34},${h[1] - 8}`, 11);
  }
  function juice(x, y) { // green juice in a clear cup
    pen(`M${x + 6},${y - 90} L${x + 34},${y - 250}`, 34); pen(`M${x + 6},${y - 90} L${x + 34},${y - 250}`, 15, '#ff8cc4');
    fill(`M${x - 84},${y - 120} L${x + 84},${y - 120} L${x + 62},${y + 130} L${x - 62},${y + 130} Z`, '#eefbe4', 13); fill(`M${x - 74},${y - 66} C${x - 30},${y - 84} ${x + 30},${y - 50} ${x + 74},${y - 66} L${x + 57},${y + 122} L${x - 57},${y + 122} Z`, '#6fbf3f', 0);
    oval(x - 26, y - 10, 11, 11, '#a9e27a', 0); oval(x + 26, y + 30, 14, 14, '#a9e27a', 0); fill(`M${x - 98},${y - 138} L${x + 98},${y - 138} L${x + 94},${y - 106} L${x - 94},${y - 106} Z`, WHITE, 12);
  }
  function can(x, y) {
    pen(`M${x - 20},${y - 100} L${486},${660}`, 36); pen(`M${x - 20},${y - 100} L${486},${660}`, 15, '#f07fa6');
    fill(`M${x - 80},${y - 110} L${x + 80},${y - 110} L${x + 84},${y + 120} L${x - 84},${y + 120} Z`, '#e8703a'); oval(x - 14, y - 4, 50, 54, '#ffd04a', 11); for (const r of [0, 1.05, 2.1]) pen(`M${x - 14 - 38 * Math.cos(r)},${y - 4 - 38 * Math.sin(r)} L${x - 14 + 38 * Math.cos(r)},${y - 4 + 38 * Math.sin(r)}`, 9, '#e8703a');
    const f = [0, 1, 2].map(i => [x + 100, y - 44 + i * 56, x + 14, y - 36 + i * 56]); f.forEach(q => seg(q, 60, INK)); f.forEach((q, i) => { seg(q, 34, SKIN); nail(q[2], q[3], 12, 12); });
  }
  // her real work laptop from behind: SAMMY in rainbow beads, rhinestones everywhere, a disco ball and a smiley
  const GEM = ['#ff4f93', '#8f5be0', '#35b7e8', '#ffb22e', '#58cf6a', '#e8344e', '#ff9cc6'], BEAD = ['#ff5f8f', '#ffd34d', '#6fd6c4', '#a98bf0', '#7be36a', '#ff8a3d', '#8fd0f7', '#e8344e'];
  const ABC = { S: [[62, 12], [34, 0], [8, 14], [10, 42], [54, 62], [60, 92], [34, 110], [4, 96]], A: [[0, 110], [32, 0], [64, 110], [52, 72], [12, 72]], M: [[0, 110], [6, 0], [38, 66], [70, 0], [76, 110]], Y: [[0, 0], [32, 54], [64, 0], [32, 54], [32, 110]] };
  const beads = q => { const P = ABC[q], o = []; let left = 0; for (let i = 0; i < P.length - 1; i++) { const [p, z] = [P[i], P[i + 1]], l = Math.hypot(z[0] - p[0], z[1] - p[1]); let d = left; for (; d < l; d += 21) o.push([p[0] + (z[0] - p[0]) * d / l, p[1] + (z[1] - p[1]) * d / l]); left = d - l; } return o; };
  const GEMS = (() => { const o = []; for (let i = 0; i < 400 && o.length < 46; i++) { const x = 645 + 345 * hash(i * 3 + 1), y = 1098 + 172 * hash(i * 3 + 2), q = 11 + 9 * Math.abs(hash(i * 3 + 3));
    if ((y > 1010 && y < 1176 && x > 312 && x < 978) || Math.hypot(x - 916, y - 1226) < 74 || Math.hypot(x - 560, y - 958) < 62 || o.some(p => Math.hypot(p[0] - x, p[1] - y) < p[2] + q + 7)) continue; o.push([x, y, q, i]); } return o; })();
  function laptop() {
    fill('M250,1290 L1040,1290 C1056,1296 1058,1318 1044,1326 L246,1326 C232,1318 234,1296 250,1290 Z', '#b4b6c4', 13); fill('M306,904 C540,896 760,896 984,904 C1004,906 1012,918 1012,936 L1020,1290 L270,1290 L278,936 C278,918 286,906 306,904 Z', '#d3d5e0', 14);
    for (const [x, y, q, i] of GEMS) { const c = GEM[i % 7], k = i % 5; if (k === 1) star(x, y, q * 1.35, c, i); else if (k === 3) { for (let j = 0; j < 5; j++) oval(x + q * .72 * Math.sin(j * 1.257), y - q * .72 * Math.cos(j * 1.257), q * .52, q * .52, c, 0); oval(x, y, q * .4, q * .4, '#fff3b0', 0); } else oval(x, y, q, q, c, 0);
      const tw = Math.sin(clock * Math.PI + i * 1.7); if (k !== 3) oval(x - q * .25, y - q * .3, q * .32, q * .32, WHITE, 0); if (tw > .8) star(x, y, q * 1.5, WHITE, 0); }
    oval(560, 958, 46, 46, '#6d7fa8', 11); inside2(560, 958, 41, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if ((r + c) % 2) { g.fillStyle = Math.sin(clock * Math.PI + r * 2 + c * 3) > .4 ? WHITE : '#c9d6f2'; g.fillRect(519 + c * 14, 917 + r * 14, 14, 14); } });
    let x = 334; for (const q of 'SAMMY') { const w = q === 'M' ? 76 : 64, B = beads(q); for (const [r, c] of [[23, INK], [16, WHITE]]) B.forEach(p => oval(x + p[0], 1038 + p[1], r, r, c, 0)); B.forEach((p, i) => oval(x + p[0], 1038 + p[1], 10.5, 10.5, BEAD[(i * 3 + w + (x | 0)) % 8], 0)); x += w + 66; }
    oval(916, 1226, 50, 50, '#ffc72e', 11); oval(900, 1212, 7, 12, INK, 0); oval(932, 1212, 7, 12, INK, 0); pen('M890,1236 C902,1258 930,1258 942,1236', 9);
  }
  const inside2 = (x, y, q, f) => { g.save(); g.beginPath(); g.arc(x, y, q, 0, 7); g.clip(); f(); g.restore(); };
  const daisyAt = (x, y, q) => { for (const w of [7, 0]) for (let i = 0; i < 5; i++) oval(x + q * .8 * Math.sin(i * 1.257), y - q * .8 * Math.cos(i * 1.257), q * .56, q * .56, WHITE, w); oval(x, y, q * .5, q * .5, GOLD, 0); };
  function sign(kind, st) {
    if (kind === 'laptop') return laptop();
    const wide = kind === 'todo';
    if (wide) fill('M150,752 C480,738 1080,762 1424,744 C1440,960 1436,1240 1420,1458 C1080,1472 460,1448 154,1464 C138,1240 138,960 150,752 Z', '#fffcf2', 15);
    else fill('M150,834 C420,818 860,846 1120,826 C1136,960 1132,1140 1116,1292 C860,1306 400,1282 154,1300 C138,1160 138,960 150,834 Z', '#fffcf2', 15);
    if (kind === 'clock') { const d = st.now; text(d.toLocaleDateString('en-US', { weekday: 'long' }), 636, 1006, 150); text(d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }), 636, 1180, 130, RED); }
    if (kind === 'timer') { const s = Math.ceil(st.left); text(s <= 0 ? 'done!' : Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 636, 1012, 290); text(s <= 0 ? 'go dance' : st.run ? 'focus time' : 'tap to start', 636, 1212, 150, RED); }
    if (kind === 'todo') st.todo.forEach((o, i) => { const y = 834 + i * 136; fill(`M260,${y - 42} L344,${y - 44} L346,${y + 42} L262,${y + 40} Z`, WHITE, 12); if (o.done) pen(`M274,${y} L302,${y + 32} L374,${y - 60}`, 22, RED); text(o.t, 388, y + 6, 114, o.done ? '#9a8d90' : INK, 'left'); });
    for (const [x, s] of [[142, 1], [wide ? 1432 : 1126, -1]]) { const f = [0, 1, 2, 3].map(i => [x - s * 16, 976 + i * 54, x + s * 52, 976 + i * 54]); f.forEach(q => seg(q, 60, INK)); f.forEach((q, i) => { seg(q, 34, SKIN); nail(q[2] + s * 3, q[3], 12, 12); }); }
  }
  // the big clock that sits behind SamME: digits 74 tall, bottoms at 110, squeezed only if a font is too wide
  const CLOCKS = [['Bubble', 'Bagel Fat One'], ['Groovy', 'Shrikhand'], ['Disco', 'Monoton'], ['Tall', 'Bebas Neue'], ['Doodle', 'Gochi Hand']];
  const TINT = { '#cdebe0': '#3fae94', '#cfe4ec': '#4f9fd0', '#f6c6d3': '#ee5f9e', '#dbe8cd': '#6fae62', '#f8cfd4': '#ef6f86', '#dfd5ee': '#9a72dc', '#4b4a6b': '#a79be8', [PEACH]: '#ef8748', '#c9d8ea': '#6d93c4', '#f7bfae': '#dd5a41', '#ffe39a': '#ee9136', '#b7addf': '#7a68c4', '#e6d6f5': '#a566d8' };
  function clockFit(c, i) { const f = CLOCKS[i][1]; c.textBaseline = 'alphabetic'; c.font = `100px '${f}', cursive`; const m = c.measureText('0123456789'), z = 7400 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent), w = c.measureText('10:08').width * z / 100; return { font: `${z}px '${f}', cursive`, k: Math.min(1, 222 / w), y: 110 - m.actualBoundingBoxDescent * z / 100 }; }
  function bigClock(d, i, sky) { g.save(); const q = clockFit(g, i); g.font = q.font; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = TINT[sky]; g.translate(120, q.y); g.scale(q.k, 1); g.fillText((d.getHours() % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0'), 0, 0); g.restore(); }
  // ---- standing up: joints are worked out each frame, then dressed in the current outfit ----
  const HIP = 1370, FLOOR = 1960, ANKLE = FLOOR - 160;
  const joint = (a, b, l, side) => { // the knee or elbow between two points, bending toward side
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l * 2 - 1), h = Math.sqrt(l * l - d * d / 4), n = Math.hypot(dx, dy) || 1;
    return [(a[0] + b[0]) / 2 + side * h * dy / n, (a[1] + b[1]) / 2 - side * h * dx / n];
  };
  const tube = (a, k, b, w, c) => { for (const [ww, cc] of [[w + 26, INK], [w, c]]) { g.beginPath(); g.moveTo(...a); g.lineTo(a[0] + (k[0] - a[0]) * .8, a[1] + (k[1] - a[1]) * .8); g.quadraticCurveTo(...k, k[0] + (b[0] - k[0]) * .2, k[1] + (b[1] - k[1]) * .2); g.lineTo(...b); g.strokeStyle = cc; g.lineWidth = ww; g.stroke(); } };
  // ---- the shoe wall: all of them are tall, so the floor is 230 below her ankle ----
  const SOLE = 'M-88,108 L208,108 C220,128 220,210 208,230 L-80,230 C-94,200 -98,136 -88,108 Z';
  const sandal = (a, b, c) => () => { // mega platforms with her toes out
    seg([0, 20, 0, 50], 118, INK); fill('M-56,20 C-68,96 -44,112 20,112 L170,112 C206,110 206,78 172,72 C120,66 70,56 56,10 Z', SKIN); seg([0, -20, 0, 54], 92, SKIN);
    fill(SOLE, a); inside(SOLE, () => { g.fillStyle = b; g.fillRect(-120, 150, 360, 22); g.fillStyle = c; g.fillRect(-120, 186, 360, 16); }); pen(SOLE); for (const [x, q] of [[192, 21], [163, 15], [140, 13]]) { oval(x, 92, q, q, SKIN, 9); nail(x + 4, 88, q * .45, q * .45); }
    fill('M58,112 C56,64 78,44 104,48 C130,56 138,84 136,112 Z', a); star(97, 82, 20, WHITE); seg([-52, 0, 52, 0], 44, INK); seg([-52, 0, 52, 0], 22, a); oval(40, 0, 12, 12, GOLD, 7);
  };
  const heel = a => () => { // sky-high platforms with a chunky black heel
    seg([0, 20, 0, 50], 118, INK); fill('M-56,20 C-68,96 -44,112 20,112 L170,112 C206,110 206,78 172,72 C120,66 70,56 56,10 Z', SKIN); seg([0, -20, 0, 54], 92, SKIN);
    const B = 'M-92,104 L204,104 C216,112 220,150 228,196 L254,290 C258,304 250,310 238,310 L128,310 C84,298 58,250 26,222 C10,212 2,222 2,244 L-2,310 L-84,310 L-94,200 Z'; fill(B, a); inside(B, () => fill('M-110,176 C-20,168 24,176 62,222 C104,272 170,282 270,252 L270,330 L-110,330 Z', '#1f1a22', 9)); pen(B); for (const [x, q] of [[192, 21], [163, 15], [140, 13]]) { oval(x, 90, q, q, SKIN, 9); nail(x + 4, 86, q * .45, q * .45); }
    fill('M44,108 C44,58 70,38 100,44 C130,54 140,82 138,108 Z', a);
  };
  const KICKS = {
    heel: heel('#ff5fa8'), heel2: heel('#f08a34'),
    mega: sandal('#ff5fa8', '#ffb3d8', '#ffffff'), sunset: sandal('#ff8a3d', '#ffd34d', '#ff5fa8'),
    socks() { fill('M-62,-70 L62,-70 C66,16 100,40 150,66 C196,88 196,126 180,132 L-70,132 C-82,64 -70,0 -62,-70 Z', WHITE); pen('M-62,-34 L62,-34', 13, '#ff5fa8'); for (const x of [-34, 14, 62, 110]) oval(x, 116, 9, 7, '#ff5fa8', 0); },
    sneaker() { fill('M-78,-64 L70,-68 C74,0 88,34 124,48 C184,62 210,86 208,122 L-86,122 C-94,56 -88,-6 -78,-64 Z', WHITE); fill('M128,50 C184,62 210,86 208,122 L120,122 C104,96 108,66 128,50 Z', '#ff5fa8', 11); star(-14, 36, 44, '#ff5fa8', 0, 9); for (const y of [-34, -6, 22]) pen(`M34,${y} L92,${y + 10}`, 11, '#ff5fa8'); fill(SOLE, WHITE); inside(SOLE, () => { g.fillStyle = '#ff8cc4'; g.fillRect(-120, 150, 360, 26); }); pen(SOLE); seg([-70, -72, 62, -76], 46, INK); seg([-70, -72, 62, -76], 24, '#ffd34d'); },
    cowgirl() { fill('M-88,-196 Q-44,-150 0,-202 Q44,-150 90,-196 L78,-10 C88,64 146,116 226,188 C246,212 236,230 204,230 L128,230 C74,218 50,178 16,170 L2,230 L-78,230 L-86,110 Z', '#ff5fa8'); fill('M112,96 C150,122 196,160 226,188 C246,212 236,230 204,230 L150,230 C118,190 106,140 112,96 Z', WHITE, 11); star(0, -70, 48, WHITE, 0, 10); pen('M-62,40 C-30,20 24,24 58,48', 9, '#ffd34d'); pen('M-62,66 C-30,46 24,50 66,76', 9, '#ffd34d'); },
    silver() { fill('M-78,-30 L70,-34 C78,14 92,44 128,58 C184,70 210,90 208,122 L-86,122 C-94,70 -88,10 -78,-30 Z', '#cfd3de'); for (const x of [-30, 6, 42]) pen(`M${x + 26},4 L${x - 10},112`, 17, WHITE); oval(172, 92, 26, 15, '#eef1f8', 0, .3); for (const y of [-6, 16]) pen(`M62,${y} L104,${y + 26}`, 9, WHITE); fill(SOLE, '#c98f52'); inside(SOLE, () => { g.fillStyle = '#e2b27c'; g.fillRect(-120, 128, 360, 26); }); pen(SOLE); },
    runner() { g.lineCap = 'butt'; seg([0, -104, 0, 0], 118, INK); seg([0, -92, 0, 10], 92, '#e8344e'); g.lineCap = 'round'; pen('M-42,-74 L42,-74', 8, WHITE); oval(-13, -44, 10, 10, INK, 0); oval(13, -44, 10, 10, INK, 0); oval(0, -28, 14, 13, INK, 0);
      fill('M-84,-14 L66,-16 C78,24 96,48 130,60 C184,70 212,92 210,124 L-88,124 C-98,80 -94,20 -84,-14 Z', WHITE); pen('M-70,96 C-30,30 20,30 60,96', 15); pen('M20,100 C50,60 90,60 130,104', 15); pen('M50,2 L96,40 M74,-6 L70,30', 9); fill('M150,66 C190,74 212,92 210,124 L160,124 Z', '#1f1a22', 9);
      const Z = 'M-94,112 L212,112 C230,140 226,190 206,208 L170,230 L70,230 L46,204 L10,230 L-74,230 C-100,210 -104,150 -94,112 Z'; fill(Z, WHITE); inside(Z, () => { pen('M-110,196 L40,196 L70,214 L230,206', 30); for (const x of [-60, 0, 60, 120]) pen(`M${x},122 L${x + 26},168`, 11, '#b9b4c4'); }); pen(Z); },
    black() { fill('M-78,-44 L70,-48 C78,10 92,42 126,56 C184,68 210,90 208,122 L-86,122 C-94,62 -88,0 -78,-44 Z', '#1f1a22'); for (const x of [-34, 4, 42]) pen(`M${x + 26},0 L${x - 12},110`, 17, WHITE); for (const y of [-14, 10]) pen(`M62,${y} L104,${y + 24}`, 9, WHITE); fill(SOLE, WHITE); pen('M-86,166 L212,166', 7, '#cfc6dd'); },
    glitter() { fill('M-78,-120 L72,-124 C74,0 88,34 124,48 C184,62 210,86 208,122 L-86,122 C-94,56 -88,-60 -78,-120 Z', '#a98bf0'); for (let i = 0; i < 17; i++) oval(-58 + (i * 47) % 118 + (i > 12 ? 90 : 0), i > 12 ? 78 + (i % 2) * 24 : -98 + i * 16, 8, 8, i % 3 ? '#ffffff' : '#ff8cc4', 0); fill(SOLE, '#ffd34d'); inside(SOLE, () => { for (const x of [-40, 60, 160]) star(x, 170, 26, WHITE); }); pen(SOLE); }
  };
  let pick = null; const kick = () => pick === 'uggs' ? null : pick || F.kick;
  function suitcase() { pen('M880,1500 L880,1380 L1010,1380 L1010,1500', 34); pen('M880,1500 L880,1380 L1010,1380 L1010,1500', 14, '#cfc6dd'); for (const x of [850, 1040]) oval(x, 1944, 24, 24, '#3d3850', 10); const C = 'M822,1500 L1068,1500 C1092,1500 1100,1512 1100,1532 L1100,1896 C1100,1920 1090,1930 1068,1930 L822,1930 C800,1930 790,1920 790,1896 L790,1532 C790,1512 800,1500 822,1500 Z'; fill(C, '#b48cf0'); inside(C, () => { for (const x of [850, 945, 1040]) pen(`M${x},1490 L${x},1940`, 9, '#8f5be0'); }); star(945, 1715, 86, '#ffffff', .1, 12); }
  function legUp(hip, foot, toe, bend, rot = 0) { // foot is the ankle; toe is -1 (left) or 1 (right)
    const l = 215, d = Math.hypot(foot[0] - hip[0], foot[1] - hip[1]); if (d > l * 2) foot = [hip[0] + (foot[0] - hip[0]) * l * 2 / d, hip[1] + (foot[1] - hip[1]) * l * 2 / d];
    const k = joint(hip, foot, l, bend); tube(hip, k, foot, 92, SKIN);
    if (F.flare) { // jeans that kick out at the shin
      const e = [k[0] + (foot[0] - k[0]) * (F.long ? .8 : .5), k[1] + (foot[1] - k[1]) * (F.long ? .8 : .5)], n = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; }, u = n(hip, k), v = n(k, e), at = (p, w, o) => [p[0] + w[0] * o, p[1] + w[1] * o];
      const P = new Path2D(), pts = [at(hip, u, 66), at(k, v, 62), at(e, v, 102), at(e, v, -102), at(k, v, -62), at(hip, u, -66)]; P.moveTo(...pts[0]); P.quadraticCurveTo(...pts[1], ...pts[2]); P.quadraticCurveTo(e[0] - v[1] * -16, e[1] + v[0] * -16, ...pts[3]); P.quadraticCurveTo(...pts[4], ...pts[5]); P.closePath();
      g.fillStyle = F.shorts; g.fill(P); g.save(); g.clip(P); seg([...at(e, v, 110).map((q, i) => q - (e[i] - k[i]) * .2), ...at(e, v, -110).map((q, i) => q - (e[i] - k[i]) * .2)], 7, F.stripe); seg([...at(hip, u, 0), ...at(e, v, 20)], 7, F.stripe); if (F.long) { const z = toe * (hip[0] < 520 ? 1 : -1); for (const [w, c] of [[30, '#ffffff'], [9, '#ffd34d']]) seg2([at(hip, u, z * 38), at(k, v, z * 36), at(e, v, z * 66)], w, c); } g.restore(); g.strokeStyle = INK; g.lineWidth = 13; g.stroke(P);
    } else if (!F.skirt) {const m = [hip[0] + (k[0] - hip[0]) * .62, hip[1] + (k[1] - hip[1]) * .62]; g.lineCap = 'butt'; seg([...hip, ...m], 158, INK); g.lineCap = 'round';
    const u = [(m[0] - hip[0]), (m[1] - hip[1])], n = Math.hypot(...u) || 1, e = [m[0] - u[0] / n * 12, m[1] - u[1] / n * 12]; g.lineCap = 'butt'; seg([...hip, ...e], 132, F.shorts);
    for (const o of [-34, 0, 34]) seg([hip[0] - u[1] / n * o, hip[1] + u[0] / n * o, e[0] - u[1] / n * o, e[1] + u[0] / n * o], 11, F.stripe); g.lineCap = 'round'; }
    if (F.tall) { const a = [k[0] + (foot[0] - k[0]) * .12, k[1] + (foot[1] - k[1]) * .12]; g.lineCap = 'butt'; seg([...a, ...foot], 136, INK); seg([a[0] + (foot[0] - a[0]) * .06, a[1] + (foot[1] - a[1]) * .06, ...foot], 110, F.shoe); g.lineCap = 'round'; }
    if (kick()) { g.save(); g.translate(...foot); g.rotate(rot); g.scale(toe, 1); KICKS[kick()](); g.restore(); return; }
    if (F.pj) { // a bunny on each foot, looking where she's going
      g.save(); g.translate(...foot); g.rotate(rot); g.scale(toe, 1);
      fill('M-92,-62 C-104,-92 -76,-112 -54,-100 C-40,-120 -10,-120 2,-104 C20,-120 52,-116 60,-98 C88,-104 102,-76 88,-56 C90,-34 62,-26 48,-38 C30,-24 6,-26 -6,-38 C-24,-24 -50,-26 -58,-38 C-76,-30 -92,-42 -92,-62 Z', '#ffc4de', 11);
      bunnyFace(42, 92, .66, .04); g.restore(); return;
    }
    g.save(); g.translate(...foot); g.rotate(rot); g.scale(toe, 1);
    fill('M-74,-62 L70,-66 C74,-6 80,34 112,52 C172,72 196,96 194,132 L-78,132 C-88,60 -82,-6 -74,-62 Z', F.shoe); fill('M-84,120 L200,120 C206,140 204,152 196,160 L-80,160 C-90,150 -90,134 -84,120 Z', F.sole, 11);
    pen('M26,8 C34,40 48,62 72,76', 9); pen('M-20,20 C-14,52 -14,76 -20,98', 9);
    if (!F.tall) fill('M-92,-62 C-104,-92 -76,-112 -54,-100 C-40,-120 -10,-120 2,-104 C20,-120 52,-116 60,-98 C88,-104 102,-76 88,-56 C90,-34 62,-26 48,-38 C30,-24 6,-26 -6,-38 C-24,-24 -50,-26 -58,-38 C-76,-30 -92,-42 -92,-62 Z', F.fluff, 11); g.restore();
  }
  function towel() { // wrapped up in a big twist after the shower
    const B = 'M250,120 C196,20 250,-120 400,-160 C540,-196 690,-120 706,-6 C714,60 690,110 652,150 Z', W = 'M80,412 C76,300 104,190 200,112 C320,20 560,20 680,120 C756,190 778,300 752,404 C690,322 600,262 470,240 C320,220 170,280 80,412 Z';
    fill(B, '#c9b2f5'); inside(B, () => { for (const d of ['M330,140 C290,20 340,-80 440,-150', 'M450,120 C430,20 480,-70 590,-140', 'M570,130 C570,60 610,-10 700,-50']) pen(d, 20, '#a98bf0'); }); pen(B);
    fill(W, '#d9c8fb'); inside(W, () => { for (const d of ['M110,330 C190,190 330,120 520,130', 'M150,190 C260,90 420,60 600,96', 'M470,236 C560,170 640,160 740,210']) pen(d, 18, '#b89cf2'); }); pen(W);
  }
  function foam(k) { // k: 1 all bubbly, 0 all clean
    if (k <= 0) return; const w = 8 * Math.sin(clock * Math.PI * 4.5), P = [[170, 590, 52], [232, 650, 58], [310, 706, 54], [400, 744, 56], [492, 740, 54], [578, 700, 58], [640, 636, 54], [652, 560, 42], [146, 520, 40], [352, 604, 24]].map(([x, y, q], i) => [x + (i % 2 ? w : -w), y + 5 * Math.sin(clock * Math.PI * 3.5 + i), q * k]);
    for (const [e, c] of [[11, INK], [0, '#ffffff']]) P.forEach(([x, y, q]) => oval(x, y, q + e, q + e, c, 0)); P.forEach(([x, y, q], i) => { if (i % 2) oval(x - q * .3, y - q * .3, q * .3, q * .24, '#d8ecff', 0); });
  }
  function hairUp(lift) {
    if (F.towel) return;
    if (F.bun) { // up for class: a big messy bun with a scrunchie
      const y = -10 * lift; g.save(); g.translate(486, 60); g.scale(1.32, 1.28); g.translate(-486, -60); fill(`M372,${-30 + y} C352,${-104 + y} 420,${-160 + y} 484,${-146 + y} C560,${-162 + y} 624,${-100 + y} 600,${-28 + y} C610,${26 + y} 550,${58 + y} 486,${52 + y} C420,${60 + y} 362,${28 + y} 372,${-30 + y} Z`, HAIR);
      for (const d of [`M404,${-20 + y} C400,${-90 + y} 470,${-126 + y} 530,${-104 + y}`, `M436,${6 + y} C430,${-50 + y} 490,${-84 + y} 540,${-58 + y}`, `M566,${-70 + y} C590,${-20 + y} 552,${26 + y} 500,${24 + y}`]) pen(d, 10, SHINE);
      pen(`M590,${-96 + y} C616,${-120 + y} 630,${-116 + y} 640,${-134 + y}`, 11, HAIR); pen(`M384,${-80 + y} C360,${-100 + y} 356,${-112 + y} 340,${-116 + y}`, 11, HAIR);
      oval(484, 44 + y, 92, 30, '#ff5fa8', 12); for (const x of [430, 466, 502, 538]) pen(`M${x},${26 + y} q8,18 0,36`, 7, '#c81e6e');
      g.restore();
      fill('M440,42 C280,36 130,130 90,330 C80,420 120,480 210,520 L690,640 C800,600 846,500 834,380 C816,176 660,46 440,42 Z', HAIR); pen('M760,300 C800,380 800,470 756,560', 10, SHINE); pen('M770,560 C790,600 780,640 800,668', 10, HAIR); return;
    }
    g.save(); g.translate(0, 200); g.scale(1 + lift * .1, 1 - lift * .12); g.translate(0, -200);
    fill('M440,42 C340,38 262,92 170,168 C92,244 50,330 42,500 C32,620 96,684 104,780 C106,870 66,930 84,1010 C104,1080 130,1110 122,1180 C200,1236 280,1220 330,1190 L740,1190 C800,1226 880,1220 944,1168 C936,1100 984,1060 988,980 C986,900 952,860 958,790 C960,740 936,700 930,640 C930,590 888,560 878,500 C872,384 792,330 780,272 C756,120 640,44 440,42 Z', HAIR);
    for (const d of ['M88,576 C92,650 150,700 156,776 C158,830 136,880 140,930', 'M182,700 C196,760 210,810 202,880 C192,960 200,1040 214,1110', 'M124,960 C122,1010 156,1050 160,1110', 'M752,390 C784,436 806,480 804,542', 'M818,436 C842,480 830,530 852,572 C866,596 872,612 874,630', 'M740,494 C742,560 764,604 806,640', 'M790,720 C806,800 840,860 826,960 C818,1030 836,1080 830,1130', 'M880,730 C876,800 916,860 910,940 C906,1000 890,1050 892,1100']) pen(d, 10, SHINE);
    g.restore();
  }
  const BODY = 'M398,806 C392,900 408,1000 402,1110 C400,1180 394,1230 398,1272 C470,1300 580,1300 652,1268 C654,1180 644,1100 644,1040 C644,940 664,860 648,780 C600,760 470,764 398,806 Z';
  function bodyUp() {
    fill('M404,1262 C396,1310 396,1370 404,1408 C470,1432 580,1430 650,1404 C656,1360 654,1310 646,1258 Z', F.shorts); for (const x of [450, 500, 552, 604]) pen(`M${x},1290 C${x - 4},1330 ${x - 4},1370 ${x},1404`, 11, F.stripe);
    if (F.tall) { // a swishy sparkly skirt
      const q = 16 * Math.sin(clock * Math.PI), d = `M400,1236 C392,1300 360,1370 ${322 + q},1436 C${390 + q},1476 ${660 + q},1474 ${728 + q},1430 C694,1370 660,1300 650,1236 Z`, D = new Path2D(d);
      g.fillStyle = F.top; g.fill(D); g.save(); g.clip(D); for (let i = 0; i < 7; i++) pen(`M${424 + i * 34},1250 Q${410 + i * 38},1340 ${352 + i * 58},1480`, 11, i % 2 ? '#ffd34d' : '#ffb0d8'); g.restore(); g.strokeStyle = INK; g.lineWidth = 13; g.stroke(D);
    }
    if (F.star) fill('M400,1240 C398,1280 398,1306 402,1322 C470,1344 580,1342 650,1318 C654,1290 652,1260 650,1240 Z', F.trim, 11);
    fill(BODY, F.top); const neck = 'M450,770 C454,816 482,840 522,840 C562,838 590,810 592,764 Z';
    if (F.sequins) { inside(BODY, () => { for (let r = 0; r < 14; r++) for (let c = 0; c < 8; c++) { const k = Math.sin(clock * Math.PI + r * 2.1 + c * 3.7); oval(390 + c * 42 + (r % 2) * 21, 780 + r * 40, 10, 10, k > .55 ? '#ffffff' : (r + c) % 2 ? '#c9a5ff' : '#ff9cd0', 0); } }); pen(BODY); fill(neck, SKIN, 11); }
    if (F.long) { g.fillStyle = F.shorts; g.fillRect(404, 1372, 238, 62); pen('M524,1330 L524,1432', 9); }
    if (F.wrap) { // a sarong tied at the hip, one side open and blowing
      const w = Math.sin(clock * Math.PI), v = Math.sin(clock * Math.PI - .9), sway = (k, f) => { g.save(); g.translate(0, 1236); g.transform(1, 0, k, 1, 0, 0); g.translate(0, -1236); f(); g.restore(); };
      const bloom = (x, y, q, c) => { for (let i = 0; i < 5; i++) oval(x + q * .62 * Math.cos(i * 1.257 + x), y + q * .62 * Math.sin(i * 1.257 + x), q * .52, q * .52, c, 0); oval(x, y, q * .3, q * .3, '#ffd34d', 0); };
      const print = L => L.forEach(([x, y, q], i) => bloom(x, y, q, ['#fff6e8', '#ff8cc4', '#fff6e8', '#ffb35c'][i % 4]));
      sway(.05 * w, () => { const K = 'M396,1226 C372,1330 306,1440 268,1580 C340,1640 420,1650 500,1628 C560,1610 600,1560 622,1500 C644,1420 654,1310 654,1226 Z'; fill(K, '#12a5ad'); inside(K, () => { print([[440, 1310, 40], [548, 1296, 32], [372, 1430, 42], [492, 1420, 46], [590, 1400, 34], [336, 1560, 40], [444, 1548, 40], [540, 1530, 36]]); pen('M250,1562 C340,1620 430,1630 500,1606 C560,1586 600,1540 626,1476', 12, '#ffd34d'); }); pen(K); });
      sway(-.1 - .14 * v, () => { const T = 'M640,1236 C690,1300 742,1390 812,1476 C766,1500 716,1500 676,1482 C664,1400 640,1320 616,1250 Z'; fill(T, '#12a5ad'); inside(T, () => print([[668, 1326, 24], [712, 1420, 32], [770, 1470, 24]])); pen(T); });
      fill('M392,1220 C470,1244 580,1244 656,1216 L656,1256 C580,1282 470,1282 390,1258 Z', '#0d8890', 11); fill('M628,1238 C656,1200 700,1204 704,1232 C702,1262 660,1268 628,1238 Z', '#12a5ad', 11); fill('M628,1238 C612,1284 634,1310 660,1300 C678,1284 660,1252 628,1238 Z', '#12a5ad', 11); oval(630, 1240, 21, 22, '#0d8890', 10);
    } else if (F.skirt) { const K = 'M398,1226 C394,1290 378,1350 360,1410 C450,1436 600,1434 690,1408 C672,1350 656,1290 652,1226 Z'; fill(K, F.shorts); inside(K, () => { if (F.stripes) { for (const x of [404, 445, 486, 527, 568, 609, 650]) pen(`M${x},1216 L${526 + (x - 526) * 1.36},1440`, 12, F.stripe); return; } if (F.dots) { for (let a = 0; a < 6; a++) for (let b = 0; b < 9; b++) oval(368 + b * 42 + (a % 2) * 21, 1246 + a * 36, 9, 9, WHITE, 0); return; } if (F.disco) for (let a = 0; a < 6; a++) for (let b = 0; b < 9; b++) { const q = Math.sin(clock * Math.PI * 2 + a * 2.1 + b * 3.7); oval(368 + b * 42 + (a % 2) * 21, 1246 + a * 36, 15, 15, q > .5 ? '#ffffff' : q > -.3 ? '#b9b2cc' : '#ff9cd0', 0); } if (F.plaid) { for (const x of [402, 470, 538, 606, 674]) pen(`M${x},1220 L${526 + (x - 526) * 1.2},1440`, 17, '#ffb3d8'); for (const y of [1282, 1350]) pen(`M340,${y} L710,${y}`, 17, '#ffb3d8'); for (const x of [436, 504, 572, 640]) pen(`M${x},1220 L${526 + (x - 526) * 1.2},1440`, 6, WHITE); for (const y of [1316, 1384]) pen(`M340,${y} L710,${y}`, 6, WHITE); return; } if (F.plain) return; pen('M370,1392 C450,1414 600,1412 680,1390', 7, F.stripe); pen('M526,1250 L526,1330', 8); for (const x of [420, 580]) pen(`M${x},1268 q4,52 50,48`, 7, F.stripe); }); }
    if (F.crop) { inside(BODY, () => { g.fillStyle = SKIN; g.fillRect(380, 1130, 300, 110); pen('M380,1132 C470,1150 580,1150 670,1128', 12); }); pen(BODY); oval(526, 1196, 6, 9, INK, 0); star(526, 1010, 60, '#ffd34d', 0, 11); fill('M394,1218 C470,1240 580,1240 654,1216 L656,1254 C580,1278 470,1278 392,1256 Z', '#ff5fa8', 11); fill('M500,1228 h52 v38 h-52 Z', GOLD, 9); }
    if (F.robe) { fill('M446,772 C456,850 490,930 532,1000 C566,930 592,850 596,766 Z', SKIN, 0); for (const [w, c] of [[74, INK], [50, '#ffffff']]) for (const d of ['M620,776 C606,880 552,980 490,1070 L470,1230', 'M430,782 C444,880 490,980 556,1070 L574,1230']) pen(d, w, c); }
    if (F.tank) fill(neck, SKIN, 11);
    if (F.art === 'castle') { for (const [x, y, w, h, c] of [[452, 1010, 32, 90, '#a98bf0'], [568, 1010, 32, 90, '#a98bf0'], [482, 1040, 88, 60, '#ffe08a'], [508, 960, 36, 90, '#ff7dbb']]) { g.fillStyle = c; g.fillRect(x, y, w, h); } for (const [x, y, w, h] of [[446, 1010, 44, 52], [562, 1010, 44, 52], [502, 960, 48, 70]]) fill(`M${x},${y} L${x + w / 2},${y - h} L${x + w},${y} Z`, '#5aa9e8', 0); oval(526, 1084, 13, 20, '#8f5be0', 0); [['#ffd34d', 440, 1130], ['#6fcdf2', 484, 1138], ['#ff5fa8', 528, 1132], ['#7ed08a', 572, 1138], ['#ffd34d', 614, 1130]].forEach(([c, x, y]) => { fill(`M${x},${y - 14} L${x + 17},${y + 34} L${x - 17},${y + 34} Z`, c, 0); oval(x, y - 20, 9, 9, SKIN, 0); }); for (const [x, y] of [[456, 912], [598, 908], [612, 962]]) star(x, y, 15, '#fff3b0'); }
    if (F.art === 'heart') { heart(526, 1004, 74, '#e8344e'); g.strokeStyle = INK; g.lineWidth = 12; g.stroke(); }
    if (F.art === 'star') star(526, 1010, 82, '#ff5fa8', 0, 12);
    if (F.art === 'mouse') { oval(488, 962, 27, 27, INK, 0); oval(566, 962, 27, 27, INK, 0); oval(527, 1006, 42, 40, INK, 0); fill('M527,1066 C500,1040 470,1046 474,1072 C478,1096 506,1090 527,1072 C548,1090 576,1096 580,1072 C584,1046 554,1040 527,1066 Z', '#e8344e', 0); }
    if (F.art === 'princess') { g.fillStyle = '#2b2320'; g.fillRect(444, 912, 164, 226); inside2(526, 1010, 78, () => { g.fillStyle = '#8a5a34'; g.fillRect(440, 920, 180, 200); }); seg([508, 1040, 470, 940], 15, WHITE); seg([544, 1040, 582, 940], 15, WHITE); oval(526, 1002, 24, 28, HAIR, 0); oval(526, 1008, 16, 19, SKIN, 0); pen('M506,984 L512,966 L519,980 L526,960 L533,980 L540,966 L546,984', 6, '#ffe9a8'); fill('M500,1040 L552,1040 L586,1136 L466,1136 Z', '#f6e3c0', 0); for (const [x, y] of [[462, 1070], [592, 1080], [588, 1000]]) star(x, y, 10, GOLD); }
    if (F.bag === 'belt') { seg([398, 1236, 652, 1232], 40, INK); seg([398, 1236, 652, 1232], 18, '#b9b4c4'); g.beginPath(); g.roundRect(444, 1186, 170, 96, 34); g.fillStyle = '#d9d5e4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 12; g.stroke(); for (let i = 0; i < 24; i++) oval(464 + (i % 8) * 19, 1210 + (i / 8 | 0) * 23, 5.5, 5.5, Math.sin(clock * Math.PI * 2 + i * 2.3) > .3 ? '#ffffff' : '#aaa3bb', 0); }
    if (F.bag === 'dots' || F.bag === 'red') { const d = F.bag === 'dots', c = d ? '#fff8ea' : '#e8344e'; pen('M622,800 C654,940 690,1090 706,1240', 30); pen('M622,800 C654,940 690,1090 706,1240', 13, d ? '#fff8ea' : '#2b2230'); const B = d ? 'M610,1236 C660,1224 760,1224 800,1238 C812,1290 810,1340 800,1372 C750,1384 660,1384 612,1372 C600,1330 600,1280 610,1236 Z' : 'M606,1236 C660,1290 750,1290 806,1232 C836,1300 816,1392 706,1394 C596,1392 578,1300 606,1236 Z'; fill(B, c); inside(B, () => { if (d) { for (let a = 0; a < 5; a++) for (let b = 0; b < 6; b++) oval(616 + b * 40 + (a % 2) * 20, 1244 + a * 32, 9, 9, INK, 0); } else { oval(684, 1322, 13, 13, INK, 0); oval(728, 1322, 13, 13, INK, 0); oval(706, 1344, 21, 20, INK, 0); star(640, 1330, 13, GOLD); star(772, 1330, 13, GOLD); } }); }
    if (F.star) { fill(neck, SKIN, 0); pen('M448,772 C452,822 482,848 522,848 C564,846 594,816 596,766', 34); pen('M448,772 C452,822 482,848 522,848 C564,846 594,816 596,766', 13, F.trim);
      pen('M470,838 C486,930 560,930 582,834', 18); pen('M470,838 C486,930 560,930 582,834', 7.5, GOLD); star(526, 920, 32, GOLD, 0, 9);
      fill('M398,806 C392,900 408,1000 402,1110 C400,1180 394,1230 398,1272 C426,1284 452,1290 480,1292 C478,1140 470,960 446,788 C428,792 412,798 398,806 Z', F.top); fill('M600,770 C582,940 574,1130 578,1292 C606,1288 632,1280 652,1268 C654,1180 644,1100 644,1040 C644,940 664,860 648,780 C632,774 616,771 600,770 Z', F.top); }
    if (F.hoodie) { fill(neck, SKIN, 0); fill('M424,790 C424,860 470,908 526,906 C584,904 628,850 624,778 L588,764 C584,816 560,840 522,840 C484,840 460,816 456,772 Z', F.top); pen('M498,906 C494,950 502,980 496,1016', 10, WHITE); pen('M556,902 C562,940 556,972 564,1006', 10, WHITE); fill('M440,1130 C500,1112 556,1112 610,1128 C622,1170 628,1210 628,1246 C560,1262 490,1262 424,1248 C424,1206 428,1166 440,1130 Z', F.top, 11); heart(526, 1060, 34, WHITE); }
  }
  function standing(m, t, look, blink, tilt) {
    const TAU = Math.PI * 2, k = m.stand; let hx = 520, hy = HIP, up = 0, lean = 0, lift = 0, fl, fr, rl = 0, rr = 0, tl = -1, tr = 1, bl = -1, br = 1, L, R, nod = tilt, sx = 1, X = 0;
    if (k === 'wave') { const q = Math.sin(t * TAU / 4); hx += 14 * q; hy += 4 * Math.sin(t * TAU / 2); fl = [432, ANKLE]; fr = [608, ANKLE]; L = [300, 1080, 398, 1236, 'fist']; R = [850, 960, 935 + 46 * Math.sin(t * TAU * 1.25), 640, 'open', .2 * Math.sin(t * TAU * 1.25)]; nod += .02 * q; }
    if (k === 'walk') { // four steps to the left, turn, four steps back
      const p = t % 4, half = p < 2, ph = t * TAU; X = (half ? 50 - 50 * p : -50 + 50 * (p - 2)); const turn = Math.min(p % 2, 2 - p % 2); sx = (half ? 1 : -1) * Math.max(.25, Math.min(1, turn / .16 + .25));
      const foot = a => { const c = Math.cos(a), s = Math.sin(a); return [520 - 104 * c, ANKLE - 74 * Math.max(0, -s), -.35 * Math.max(0, -s)]; }, a = foot(ph + Math.PI), b = foot(ph);
      hy += 16 - 14 * Math.abs(Math.sin(ph)); fl = a; fr = b; rl = a[2]; rr = b[2]; tl = tr = -1; bl = br = -1; lean = -.03; lift = .12 * Math.abs(Math.sin(ph)); nod += .02 * Math.sin(ph * 2);
      const w = -Math.cos(ph); L = [430 + 50 * w, 1050, 380 + 150 * w, 1180, 'fist']; R = [630 - 60 * w, 1050, 560 - 150 * w, 1190, 'fist'];
    }
    if (k === 'come') { // walking towards you
      const s = Math.sin(t * TAU), c = Math.abs(s), e = Math.max(0, 1 - t / NEAR); hx += 16 * s * e; hy += 12 * (1 - c) * e; fl = [440, ANKLE - 96 * Math.max(0, s)]; fr = [604, ANKLE - 96 * Math.max(0, -s)]; lift = .08 * c * e; nod += .03 * s * e;
      L = [316, 1080, 392 + 30 * s, 1226 - 46 * Math.max(0, -s), 'fist']; R = [738, 1076, 664 + 30 * s, 1226 - 46 * Math.max(0, s), 'fist'];
    }
    if (k === 'juice') { const b = Math.sin(t * TAU), c = Math.abs(b); hx += 40 * b; hy += 26 * c; fl = [420, ANKLE - 60 * Math.max(0, b)]; fr = [622, ANKLE - 60 * Math.max(0, -b)]; rl = -.25 * Math.max(0, b); rr = .25 * Math.max(0, -b); lean = -.045 * b; nod += .05 * b; lift = .1 * c;
      L = [200, 930 + 30 * b, 90 - 30 * b, 640 + 70 * b, 'open']; R = [876, 1010, 966, 830 - 24 * c, 'grip']; }
    if (k === 'concert') { const b = Math.sin(t * TAU / 2), c = Math.abs(Math.sin(t * TAU)); hx += 30 * b; hy += 26 * c; fl = [424, ANKLE - 40 * Math.max(0, b)]; fr = [618, ANKLE - 40 * Math.max(0, -b)]; lean = -.04 * b; nod += .07 * b; lift = .08 * c;
      L = [196, 960, 40 + 44 * b, 690 - 26 * c, 'open', .2 * b]; R = [870, 950, 1000 + 70 * b, 690, 'grip']; }
    if (k === 'hang') { // both hands on the bottom of the clock, legs kicking
      const s = Math.sin(t * TAU), q = Math.sin(t * TAU / 2); fl = [452 - 34 * q, ANKLE - 60 * Math.max(0, s)]; fr = [590 - 34 * q, ANKLE - 60 * Math.max(0, -s)]; rl = .3 * Math.max(0, s); rr = -.3 * Math.max(0, -s); lift = .05 * Math.abs(q); nod -= .06 * q;
      L = [176, 600, 190, 60, 'fist']; R = [800, 560, 790, 60, 'fist'];
    }
    if (k === 'jump') {
      const p = (t % (4 / 3)) / (4 / 3), air = p > .3 && p < .8, q = (p - .3) / .5, sq = p <= .3 ? Math.sin(p / .3 * Math.PI) : p >= .8 ? .55 * Math.sin((p - .8) / .2 * Math.PI) : 0; up = air ? 250 * 4 * q * (1 - q) : 0; hy += 120 * sq; const tuck = air ? Math.sin(q * Math.PI) : 0;
      fl = [428 - 60 * tuck, ANKLE - 130 * tuck]; fr = [612 + 60 * tuck, ANKLE - 130 * tuck]; rl = -.3 * tuck; rr = .3 * tuck; lift = air ? (q - .5) * 1.6 : -.1 * sq;
      const e = air ? 1 : Math.max(0, 1 - sq * 1.7) * .3; L = [270 - 30 * e, 1040 - 210 * e, 230 - 130 * e, 1190 - 640 * e, 'open']; R = [780 + 40 * e, 1040 - 210 * e, 820 + 130 * e, 1190 - 640 * e, 'open'];
    }
    if (k === 'shrug') { const p = t % 4, e = ez(p, 1.15, 1.45) - ez(p, 2.5, 2.8); hy += 5 * Math.sin(t * TAU / 2) - 14 * e; hx += 10 * Math.sin(t * TAU / 4); fl = [430, ANKLE]; fr = [612, ANKLE]; lift = .05 * e;
      L = lerp([286, 1070, 330, 1240, 'fist'], [214, 1096, 60, 960, 'open', -.5], e); R = lerp([760, 1070, 716, 1240, 'fist'], [838, 1096, 990, 960, 'open', .5], e); L[4] = R[4] = e > .5 ? 'open' : 'fist'; if (e <= .5) L.length = R.length = 5; }
    if (k === 'surf') { const b = Math.sin(t * TAU / 2), c = Math.sin(t * TAU / 4); hx += 26 * b; hy += 96 + 22 * c; fl = [300, ANKLE]; fr = [742, ANKLE]; lean = -.07 * b; nod += .06 * b; lift = .12 + .05 * c;
      L = [180, 960 - 40 * b, 6, 860 - 90 * b, 'open', .15 * b]; R = [860, 930 + 40 * b, 1030, 790 + 90 * b, 'open', .15 * b]; }
    if (k === 'dance') { const b = Math.sin(t * TAU), c = Math.abs(b); hx += 44 * b; hy += 30 * c; fl = [420, ANKLE - 60 * Math.max(0, b)]; fr = [622, ANKLE - 60 * Math.max(0, -b)]; rl = -.25 * Math.max(0, b); rr = .25 * Math.max(0, -b); lean = -.05 * b; nod += .06 * b; lift = .1 * c;
      L = [200, 930 + 30 * b, 90 - 30 * b, 640 + 70 * b, 'open']; R = [850, 930 - 30 * b, 950 - 30 * b, 640 - 70 * b, 'open']; }
    if (k === 'era') { const b = Math.sin(t * TAU / 2), c = Math.abs(Math.sin(t * TAU)); hx += 34 * b; hy += 20 * c; fl = [424, ANKLE - 50 * Math.max(0, b)]; fr = [618, ANKLE - 50 * Math.max(0, -b)]; rl = -.2 * Math.max(0, b); rr = .2 * Math.max(0, -b); lean = -.04 * b; nod += .05 * b; lift = .06 * c;
      L = [196, 960, 40 + 44 * b, 690 - 26 * c, 'open', .2 * b]; R = [840, 1010, 668, 850, 'grip']; }
    if (k === 'swoon') { // sees it, melts, then twirls on one foot
      const p = t % 4, e = ez(p, .75, 1.1) - ez(p, 3.7, 4), b = Math.sin(t * TAU), q = Math.min(1, Math.max(0, (p - 1.9) / .9)), c = Math.cos(TAU * q * q * (3 - 2 * q));
      sx = Math.sign(c || 1) * Math.max(.16, Math.abs(c)); up = 46 * e * Math.max(0, Math.sin((p - .75) / .35 * Math.PI)) * (p < 1.1 ? 1 : 0); hy -= 10 * e * Math.abs(b); hx += 8 * b * e; lift = .22 * e * Math.sin(q * Math.PI) + .04 * b * e; nod += .05 * b * e;
      fl = lerp([440, ANKLE], [516, ANKLE], e); fr = lerp([604, ANKLE], [640, ANKLE - 168], e); rr = .5 * e; L = lerp([338, 1060, 440, 960, 'fist'], [286, 930, 118, 880 + 34 * b, 'open'], e); R = lerp([712, 1060, 612, 960, 'fist'], [762, 930, 930, 880 - 34 * b, 'open'], e);
    }
    if (k === 'coffee') { // shuffles up, drinks, comes alive
      const s = ez(t, .85, 1.1) - ez(t, 1.8, 2), j = t > 2 ? Math.abs(Math.sin((t - 2) * 9)) : 0; up = 70 * j; lift = .3 * j; hy += t < .85 ? 12 : 0; fl = [430, ANKLE]; fr = [612, ANKLE]; nod -= .1 * s;
      L = t > 2 ? [286, 930, 170, 700, 'open'] : [300, 1080, 398, 1236, 'fist']; R = lerp([860, 1040, 850, 900, 'grip'], [800, 960, 600, 800, 'grip'], s);
    }
    if (k === 'chill') { const b = Math.sin(t * TAU / 4); hx += 10 * b; hy += 4 * Math.sin(t * TAU / 2); fl = [434, ANKLE]; fr = [608, ANKLE]; lift = .03 * b; L = [300, 1080, 398, 1236, 'fist']; R = [742, 1080, 650, 1236, 'fist']; }
    if (k === 'giggle') { const b = Math.sin(t * 24); hy += 34 + 10 * b; hx += 16 * b; fl = [452, ANKLE]; fr = [590, ANKLE - 40 * Math.max(0, b)]; lean = .05 * b; lift = .12 * Math.abs(b); L = [318, 1060, 470, 1150 + 12 * b, 'fist']; R = [734, 1060, 580, 1120 - 12 * b, 'fist']; }
    if (k === 'plank') { const e = .5 - .5 * Math.cos(t * Math.PI * 1.1); fl = [500, ANKLE]; fr = [566 + 150 * e, ANKLE - 34 * e]; rr = .3 * e; tl = -1; tr = -1; hx = 520; L = [250, 900, 78, 880, 'fist']; R = [800, 930, 960, 800, 'peace']; } // one arm, one leg up, not even trying
    if (k === 'disco') { const e = m.e, mix = (a, b) => a + (b - a) * e; hx += 30 - 60 * e; fl = [400, ANKLE]; fr = [650, ANKLE]; lean = .05 - .1 * e; lift = .05; L = [300, 1080, 398, 1236, 'fist']; R = [mix(800, 850), mix(1060, 770), mix(470, 1010), mix(1200, 530), 'peace']; } // point down, point up
    if (k === 'robot') { const a = m.e * Math.PI, y = 250 * Math.cos(a), o = 90 * Math.sin(a); fl = [434, ANKLE]; fr = [608, ANKLE]; L = [160, 890, 160 - o, 890 + y, "open"]; R = [890, 890, 890 + o, 890 - y, "open"]; } // elbows out, forearms swinging
    if (k === 'wash') { const c = 26 * Math.cos(t * TAU * 2) * (m.foam ? 1 : 0), d = 30 * Math.sin(t * TAU * 2) * (m.foam ? 1 : 0); fl = [430, ANKLE]; fr = [612, ANKLE]; L = [196, 1010, 178 + c, 790 + d, 'fist', .25]; R = [836, 1000, 716 - c, 780 + d, 'fist', -.3]; }
    if (k === 'hold') { const b = Math.sin(t * TAU / 2); hx += 10 * b; hy += 5 * Math.sin(t * TAU); fl = [434, ANKLE]; fr = [608, ANKLE]; lift = .04 * b; nod += .02 * b; L = [300, 1080, 398, 1236, 'fist']; R = [840, 1010, 900 + 10 * b, 820 + 14 * b, 'grip']; }
    if (k === 'type') { const b = 22 * Math.sin(t * 34); fl = [430, ANKLE]; fr = [612, ANKLE]; L = [310, 1060, 430, 1160 + b, 'fist']; R = [742, 1060, 616, 1160 - b, 'fist']; }
    if (m.tread) { X = 0; sx = 1; }
    if (kick() && k !== 'hang') { const H = /heel/.test(kick()), u = H ? 150 : 70; if (H && k === 'shrug') { fl = [368, ANKLE]; fr = [688, ANKLE]; tl = 1; bl = -1; } hy -= u; fl = [fl[0], fl[1] - u]; fr = [fr[0], fr[1] - u]; }
    const sh = 1 - up / 900; g.save(); g.translate(X, 0); // shadow on the floor
    g.beginPath(); g.ellipse(0, -2, 34 * sh, 5 * sh, 0, 0, 7); g.fillStyle = m.bg ? 'rgba(20,8,20,.42)' : 'rgba(40,20,40,.16)'; if (!m.surf && !m.flat) g.fill();
    const z = k === 'jump' ? .106 : k === 'surf' ? .107 : k === 'era' || k === 'concert' ? .112 : .12; if (k === 'hang') { g.translate(0, -200); g.rotate(.11 * Math.sin(t * TAU / 2)); g.scale(.101, .101); g.translate(-500, -50); } else { g.scale(z * sx, z); g.translate(-520, -FLOOR - up); }
    const dx = hx - 520, dy = hy - HIP, hold = f => { g.save(); g.translate(520 + dx, HIP + dy); g.rotate(lean); g.translate(-520, -HIP); f(); g.restore(); }, top = f => hold(() => { g.save(); g.translate(520, 800); g.rotate(nod); g.translate(-520, -800); f(); g.restore(); });
    const arm = (a, s) => { a[6] = s < 0 ? [436, 846] : [612, 838]; raised(a, s); }, side = k === 'walk';
    if (m.surf) board(); if (m.bag) { g.save(); g.translate(/heel/.test(kick()) ? 130 : 0, 0); suitcase(); g.restore(); }
    top(() => hairUp(lift)); if (side) hold(() => arm(R, 1)); else hold(() => { if (k !== 'wash') arm(L, -1); if (k !== 'era' && k !== 'coffee' && k !== 'juice' && k !== 'concert' && k !== 'wash' && k !== 'hold') arm(R, 1); });
    legUp([hx + 62, hy + 10], fr, tr, br, rr); legUp([hx - 62, hy + 10], fl, tl, bl, rl); hold(bodyUp);
    if (F.boa) { const w = Math.sin(t * TAU + .6) * 1.5; hold(() => boa(w, [[330, 1420], [336, 1300], [352, 1180], [372, 1060], [392, 950], [430, 870], [524, 880], [618, 860], [660, 940], [684, 1050], [700, 1170], [712, 1290], [716, 1410]])); }
    if (F.lei) hold(() => lei(t)); if (F.cloud) hold(() => cloud(t));
    if (side) hold(() => arm(L, -1)); top(() => { head(m, look, blink, t); if (m.hat) { g.save(); g.translate(430, 78); g.scale(8.33, 8.33); bits(m.hat, t); g.restore(); } });
    if (k === 'coffee') hold(() => { g.save(); g.translate(R[2] + 30, R[3] + 40); g.scale(2.3, 2.3); mug(0, -112, clock); g.restore(); arm(R, 1); });
    if (k === 'wash') hold(() => { arm(L, -1); arm(R, 1); });
    if (k === 'hold') hold(() => { if (m.held) { g.save(); g.translate(R[2] + 12, R[3] - 10); g.scale(8.33, 8.33); bits(m.held, t); g.restore(); } arm(R, 1); });
    if (k === 'juice') hold(() => { juice(R[2] + 8, R[3] - 60); arm(R, 1); });
    if (k === 'concert') hold(() => { const a = .35 * Math.sin(t * TAU / 2); g.save(); g.translate(R[2], R[3] - 20); g.rotate(a); seg([0, 40, 0, -170], 50, INK); seg([0, 40, 0, -170], 28, '#f4f1fa'); star(0, -250, 150, '#fff3b0', 0); star(0, -250, 104, '#ffc72e', 0, 13); g.restore(); arm(R, 1); });
    if (k === 'era') hold(() => { seg([640, 800, 580, 742], 58, INK); seg([700, 858, 580, 742], 34, '#3d3850'); oval(560, 722, 44, 44, '#cfc6dd', 12); pen('M532,700 L590,744 M534,742 L588,702', 7); arm(R, 1); });
    g.restore();
  }
  // ---- things for the real-world moods ----
  function shades() { // always pushed up on top of her head, never on her face
    const G = 'M150,392 C260,372 460,352 592,358 C600,420 562,466 470,470 C410,470 380,442 358,430 C342,424 330,430 322,442 C300,482 240,498 196,488 C158,476 146,430 150,392 Z';
    g.save(); g.translate(20, -208); pen('M586,384 C640,392 690,420 724,470', 34, '#b7a9c6'); pen('M586,384 C640,392 690,420 724,470', 18); pen(G, 36, '#b7a9c6'); fill(G, '#17131a', 14);
    inside(G, () => { g.globalAlpha = .6; fill('M224,340 L270,340 L214,520 L168,520 Z', '#8d7fa6', 0); fill('M470,320 L522,320 L456,500 L404,500 Z', '#8d7fa6', 0); g.globalAlpha = 1; }); g.restore();
  }
  function bow(x, y, z, a, c, dot) { g.save(); g.translate(x, y); g.rotate(a); g.scale(z, z); for (const k of [-1, 1]) { fill(k < 0 ? 'M-6,10 C-30,60 -44,96 -70,128 L-34,126 C-10,90 4,50 10,14 Z' : 'M6,10 C30,60 44,96 70,128 L34,126 C10,90 -4,50 -10,14 Z', c, 11); } fill('M0,0 C-40,-60 -108,-80 -124,-50 C-136,-16 -124,46 -100,60 C-66,68 -26,36 0,6 C26,36 66,68 100,60 C124,46 136,-16 124,-50 C108,-80 40,-60 0,0 Z', c); pen('M-24,2 L-74,-12', 7); pen('M24,2 L74,-12', 7); oval(0, 2, 25, 28, c, 11); g.restore(); }
  function ears() {
    if (F.ears === 'claw') { // mouse claw clip at the side, skinny oval shades pushed up in her hair
      for (const [x, y, q] of [[704, 128, 57], [806, 164, 57], [744, 206, 78]]) oval(x, y, q, q, '#b7a9c6', 0); oval(704, 128, 44, 44, '#241d2b', 12); oval(806, 164, 44, 44, '#241d2b', 12); oval(744, 206, 66, 60, '#241d2b', 12); oval(724, 186, 16, 11, '#6d6079', 0, -.5); 
      pen('M226,222 C320,150 480,126 650,200', 34, '#b7a9c6'); pen('M226,222 C320,150 480,126 650,200', 18); for (const [x, y, a] of [[318, 176, -.3], [500, 152, .05]]) { oval(x, y, 96, 60, '#b7a9c6', 0, a); oval(x, y, 82, 46, '#17131a', 15, a); oval(x - 24, y - 12, 20, 9, '#8d7fa6', 0, a - .2); } return; }
    const seq = F.ears === 'tiara'; for (const [x, y] of [[186, 62], [724, 104]]) { oval(x, y, 143, 143, '#b7a9c6', 0); oval(x, y, 128, 128, '#241d2b', 14); if (seq) inside2(x, y, 118, () => { for (let a = 0; a < 9; a++) for (let b = 0; b < 9; b++) oval(x - 118 + b * 30 + (a % 2) * 15, y - 118 + a * 30, 8, 8, Math.sin(clock * Math.PI * 2 + a * 2.1 + b * 3.7) > .5 ? '#ffffff' : '#6d6079', 0); }); else oval(x - 30, y - 42, 36, 24, '#6d6079', 0, -.6); }
    pen('M176,196 C280,86 420,48 520,58 C620,72 700,130 752,226', 46); pen('M176,196 C280,86 420,48 520,58 C620,72 700,130 752,226', 22, '#3a3040');
    if (seq) { fill('M300,112 C290,60 296,20 300,-6 L352,44 L388,-40 L430,30 L470,-76 L512,30 L556,-36 L588,50 L642,6 C644,40 640,90 632,120 C540,70 400,66 300,112 Z', '#eef0fa', 12); for (const [x, y, q, c] of [[470, 28, 17, '#ff8cc4'], [388, 34, 12, '#6fcdf2'], [554, 38, 12, '#6fcdf2'], [330, 66, 9, '#ff8cc4'], [610, 74, 9, '#ff8cc4']]) oval(x, y, q, q, c, 7); const w = Math.sin(clock * Math.PI * 2); if (w > 0) star(470, -76, 40 * w, WHITE, 0); }
    else if (F.ears === 'bows') { bow(292, 104, .86, -.32, '#fff6e2'); bow(650, 128, .86, .36, '#fff6e2'); }
  }
  function flower(x, y, z) { g.save(); g.translate(x, y); g.scale(z, z); for (const w of [1, 0]) for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * 1.257 + .3); oval(0, -52, 38, 50, w ? INK : '#fff6e8', w ? 24 : 0); if (!w) oval(0, -34, 18, 30, '#ffd34d', 0); g.restore(); } oval(0, 0, 15, 15, '#ff9a3d', 0); g.restore(); }
  function cloud(t) { // a fat fluffy boa with both ends blowing out behind her
    const w = Math.sin(t * Math.PI), v = Math.sin(t * Math.PI - 1), run = (P, n) => { const o = []; for (let i = 0; i < n; i++) { const q = i / (n - 1), a = 1 - q; o.push([0, 1].map(c => a * a * a * P[0][c] + 3 * a * a * q * P[1][c] + 3 * a * q * q * P[2][c] + q * q * q * P[3][c])); } return o; };
    const puff = L => { const R = i => 43 + 7 * Math.abs(hash(i)); for (const [e, c] of [[12, INK], [0, '#ff9ccb']]) L.forEach(([x, y], i) => [-1, 1].forEach(z => oval(x + z * 8 * hash(i + 5), y + z * 21, R(i) + e, R(i) + e, c, 0))); L.forEach(([x, y], i) => { if (i % 2) { g.beginPath(); g.arc(x, y - 6, 20, .4, 2.5); g.strokeStyle = '#e0629f'; g.lineWidth = 8; g.stroke(); } }); };
    puff(run([[520, 900], [380, 1180], [240, 1130 + 40 * v], [-20, 1290 + 60 * v]], 12)); puff(run([[420, 850], [270, 880], [170, 1010 + 40 * w], [-90, 990 + 70 * w]], 12)); puff(run([[404, 850], [450, 920], [590, 920], [648, 840]], 7));
  }
  function lei(t) { const w = 10 * Math.sin(t * Math.PI), C = ['#ff8cc4', '#ffffff', '#ffd34d', '#c79bff']; for (let i = 0; i <= 12; i++) { const q = i / 12, a = Math.PI * (1 - q), x = 524 + 112 * Math.cos(a) + w * Math.sin(a), y = 800 + 250 * Math.sin(a); g.save(); g.translate(x, y); g.rotate(i); for (let k = 0; k < 5; k++) oval(21 * Math.cos(k * 1.257), 21 * Math.sin(k * 1.257), 20, 20, INK, 9); for (let k = 0; k < 5; k++) oval(21 * Math.cos(k * 1.257), 21 * Math.sin(k * 1.257), 18, 18, C[i % 4], 0); oval(0, 0, 10, 10, '#ff9a3d', 0); g.restore(); } }
  function board() {
    fill('M1130,1990 C1160,2050 1190,2090 1230,2100 C1236,2050 1230,2010 1210,1976 Z', '#e0a81e'); const B = 'M-330,1930 C-180,1900 200,1912 560,1912 C960,1912 1290,1926 1380,1962 C1290,2010 960,2040 560,2040 C160,2040 -220,2010 -330,1930 Z';
    fill(B, '#ff5fa8'); inside(B, () => { fill('M-400,1992 L1400,1992 L1400,2100 L-400,2100 Z', '#fff3c4', 0); pen('M-330,1950 C100,1960 800,1962 1380,1960', 18, '#ffd34d'); for (const x of [-60, 60, 980, 1100]) star(x, 1956, 40, WHITE); }); pen(B);
  }
  function spray(t) { // the wave curling round the front of the board
    const y = 282 + 5 * Math.sin(t * Math.PI / 2); for (const [c, o, a] of [['#3f6d86', 6, .85], ['#ffffff', 0, .95]]) { g.save(); g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.moveTo(-6, 300); for (let x = -6; x <= 246; x += 6) g.lineTo(x, y + o - 7 + .0011 * (x - 120) ** 2 * -1 + 3.4 * Math.sin(x / 9 + t * Math.PI * 2) + 2 * Math.sin(x / 4.3 - t * Math.PI * 3)); for (let x = 246; x >= -6; x -= 6) g.lineTo(x, y + o + 5 + 4 * Math.sin(x / 13 + t * Math.PI) - .0011 * (x - 120) ** 2); g.fill(); g.restore(); }
    for (let i = 0; i < 16; i++) { const q = (t + i * .37) % 1, s = i % 2 ? 1 : -1, x = 120 + s * (84 + 44 * q + (i * 13) % 20), Y = y - 6 - 46 * q + 62 * q * q; g.globalAlpha = 1 - q; oval(x, Y, 2.6 - q, 2.6 - q, WHITE, 0); } g.globalAlpha = 1;
  }
  function orbit(t, front) { // gold stars and scribbles going round her head
    for (let i = 0; i < 6; i++) { const a = t * Math.PI + i * Math.PI / 3, s = Math.sin(a); if ((s > 0) !== !!front) continue; const x = 70 + 70 * Math.cos(a), y = 92 + 15 * s, r = 8 + 3 * s; if (i % 2) star(x, y, r, GOLD, a, 1.8); else { const sp = (w, c) => { g.beginPath(); for (let k = 0; k <= 26; k++) g[k ? 'lineTo' : 'moveTo'](x + k * .36 * Math.cos(k * .62 + a * 2), y + k * .3 * Math.sin(k * .62 + a * 2)); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }; sp(4.6, INK); sp(2.2, '#ffd34d'); } }
  }
  const BG = {};
  function backdrop(m, t, at) {
    const i = BG[m.bg], p = at % 4, k = m.yell && p > .85 && p < 3.1 ? 3 : 0; if (i) g.drawImage(i, -6 + k * Math.sin(t * 61), -8 + k * Math.cos(t * 53), 252, 336);
    if (m.yell) { g.save(); g.translate(43, 226); g.fillStyle = 'rgba(30,14,8,.35)'; g.fillRect(-34, 19, 70, 5); g.scale(.105, .105); g.translate(-645, -1130); g.lineCap = g.lineJoin = 'round'; laptop(); g.restore(); }
    if (m.orbit) { g.fillStyle = 'rgba(40,16,8,.28)'; g.beginPath(); g.ellipse(118, 308, 104, 11, 0, 0, 7); g.fill(); g.lineCap = g.lineJoin = 'round'; orbit(t, 0); }
    if (m.surf) for (let i = 0; i < 26; i++) { const a = Math.sin(t * Math.PI * (1 + i % 3) + i * 2.4); if (a > .55) star(168 + (hash(i) * (10 + i * 1.5)), 156 + i * 5.6, 3.4 * a, '#fff6d0', 0); }
    if (m.works) for (let f = 0; f < 5; f++) { const q = (t / 2 + f * .4) % 1, X = [34, 204, 72, 178, 120][f], Y = [92, 108, 58, 62, 40][f], c = ['#ff7dbb', '#ffd34d', '#7fd6ff', '#c79bff', '#ffffff'][f], b = Math.max(0, (q - .25) / .75), e = 1 - (1 - b) ** 3; g.save(); g.globalCompositeOperation = 'lighter'; if (q < .25) seg([X, 240 - (240 - Y) * q / .25 + 14, X, 240 - (240 - Y) * q / .25], 1.8, '#ffe9b0'); else { g.globalAlpha = Math.min(1, 1.9 * (1 - b)); const h = g.createRadialGradient(X, Y, 0, X, Y, 46); h.addColorStop(0, c); h.addColorStop(1, 'transparent'); g.fillStyle = h; g.globalAlpha *= .4; g.fillRect(X - 46, Y - 46, 92, 92); g.globalAlpha = Math.min(1, 1.9 * (1 - b)); for (let r = 0; r < 2; r++) for (let j = 0; j < 16; j++) { const a = j * Math.PI / 8 + r * .2, d = (r ? 22 : 40) * e, dx = Math.cos(a), dy = Math.sin(a), D = 9 * b * b; seg([X + dx * d * .72, Y + dy * d * .72 + D * .6, X + dx * d, Y + dy * d + D], 1.7, j % 3 ? c : '#ffffff'); } } g.restore(); }
  }
  const GUM = '#ee9193', THROAT = '#74343f';
  function screamOut(t) { // stage one: a round head that is mostly mouth, centred on 0,0
    const j = 7 * Math.sin(t * 47);
    fill('M-40,-440 C-190,-452 -300,-400 -400,-352 C-520,-318 -640,-352 -716,-452 C-742,-360 -700,-270 -640,-216 C-690,-196 -700,-150 -676,-110 C-600,-60 -560,-10 -540,60 C-500,110 -470,130 -440,190 C-420,270 -380,300 -340,330 C-300,440 -180,500 -60,520 C60,560 160,520 250,540 C320,560 350,600 372,566 C400,470 452,380 470,220 C500,60 490,-120 440,-240 C360,-380 160,-452 -40,-440 Z', HAIR);
    for (const d of ['M-620,-340 C-540,-290 -460,-280 -390,-292', 'M-580,-180 C-520,-160 -470,-160 -420,-176', 'M-470,20 C-440,40 -420,50 -396,52', 'M440,60 C446,180 420,300 388,400', 'M-180,470 C-80,506 20,508 120,496']) pen(d, 11, SHINE);
    fill('M-6,-420 C240,-424 410,-230 410,20 C410,270 240,440 0,440 C-240,440 -404,268 -404,20 C-404,-220 -240,-420 -6,-420 Z', SKIN);
    fill('M40,-452 C-150,-470 -330,-370 -398,-150 C-350,-190 -300,-214 -262,-222 C-170,-250 -20,-310 40,-452 Z', HAIR, 11); fill('M20,-452 C60,-370 200,-330 280,-270 C350,-220 396,-160 424,-60 C470,-180 420,-320 320,-396 C230,-456 110,-470 20,-452 Z', HAIR, 11); for (const d of ['M-40,-420 C-130,-330 -240,-290 -330,-240', 'M120,-420 C220,-380 320,-310 380,-210']) pen(d, 10, SHINE);
    oval(-402, -60, 40, 44, SKIN); hoop(-412, 34, 46, 52);
    // the mouth: pinched up under her top lip, wide at both sides
    const O = 'M-318,-96 C-280,-176 -190,-196 -118,-160 C-60,-130 -10,-86 40,-58 C80,-40 110,-44 146,-58 C200,-72 256,-52 288,-22 C292,90 274,190 236,292 C160,318 90,312 30,330 C-60,316 -170,318 -268,276 C-330,160 -346,20 -318,-96 Z';
    fill(O, GUM, 0); inside(O, () => {
      fill('M-196,268 C-236,150 -226,0 -140,-62 C-90,-100 -34,-86 6,-46 C10,-10 2,60 34,72 C74,78 78,30 66,-26 C130,-30 172,40 160,140 C152,210 130,262 100,330 L-150,330 Z', THROAT, 11);
      fill(`M-6,-90 C2,-40 ${-8 + j},20 ${14 + j},52 C${30 + j},84 ${76 + j},76 ${74 + j},36 C${70 + j},-10 54,-40 62,-90 Z`, GUM, 0); pen('M4,-52 C8,-10 -2,20 14,52 C30,84 76,76 74,36 C70,0 60,-20 60,-44', 10);
      fill('M-96,340 C-80,276 -10,262 40,284 C84,300 96,320 92,350 Z', '#f3a9ad', 10); pen('M0,290 C4,306 4,318 2,330', 8);
      fill('M-350,-100 C-280,-210 -170,-230 -96,-160 L-52,-126 C-70,-104 -90,-104 -112,-116 C-180,-150 -250,-134 -296,-66 Z', WHITE, 10); for (const d of ['M-250,-190 L-240,-122', 'M-196,-200 L-190,-138', 'M-140,-180 L-140,-128']) pen(d, 7);
      fill('M176,-90 L310,-60 L300,30 C262,6 220,-10 178,-16 Z', WHITE, 10); pen('M222,-80 L220,0', 7); pen('M262,-60 L258,16', 7);
      fill('M-300,236 C-240,262 -170,274 -108,274 L-112,340 L-300,330 Z', WHITE, 10); for (const x of [-226, -166]) pen(`M${x},250 L${x},330`, 7); fill('M112,276 C160,276 210,266 262,246 L250,340 L108,340 Z', WHITE, 10); for (const x of [160, 208]) pen(`M${x},262 L${x - 2},330`, 7);
    }); pen(O);
    fill('M-14,-92 C-6,-132 30,-150 56,-124 C76,-154 122,-146 132,-108 C142,-84 168,-78 190,-66 C150,-38 112,-26 76,-34 C40,-42 10,-64 -14,-92 Z', LIP, 11); pen('M56,-124 C62,-112 64,-104 64,-94', 8); fill('M-56,318 C-20,340 40,342 86,318 C76,356 40,368 12,364 C-20,364 -46,350 -56,318 Z', LIP, 11);
    pen('M150,-196 C172,-204 192,-190 188,-168 C184,-146 162,-146 148,-156', 12);
    for (const [x, y, q, z, u, v, side] of [[10, -262, 112, 116, 62, 46, -1], [236, -238, 94, 106, -26, 48, 1]]) { oval(x, y, q, z, WHITE); oval(x + u + 4 * Math.sin(t * 50), y + v + 4 * Math.cos(t * 43), 23, 24, INK, 0); for (const k of [.35, .6, .82]) { const f = side < 0 ? Math.PI + k : -k, X = x + q * Math.cos(f), Y = y - z * Math.abs(Math.sin(f)); pen(`M${X},${Y} l${side * 34},${-30 + 14 * (1 - k)}`, 10); } }
  }
  function screamBack(t) { // stage two: head thrown right back, nothing left but mouth
    const j = 9 * Math.sin(t * 47);
    fill('M120,-330 C-80,-330 -300,-330 -420,-380 C-540,-420 -640,-450 -700,-520 C-722,-420 -700,-330 -660,-260 C-690,-190 -660,-120 -610,-60 C-600,40 -560,80 -520,150 C-440,330 -380,380 -250,430 C-150,520 -40,500 60,530 C240,500 400,380 470,180 L300,-200 Z', HAIR);
    for (const d of ['M-600,-400 C-520,-350 -440,-320 -350,-310', 'M-590,-240 C-520,-220 -450,-210 -390,-214', 'M-160,440 C-60,474 40,470 130,440']) pen(d, 11, SHINE);
    g.save(); g.rotate(-.34); oval(462, -46, 40, 40, SKIN); oval(0, 0, 470, 372, SKIN); g.beginPath(); g.ellipse(462, -46, 40, 40, 0, -2.0, 1.7); g.strokeStyle = INK; g.lineWidth = 13; g.stroke();
    const O = 'M-388,34 C-372,-150 -150,-262 90,-268 C230,-268 330,-226 376,-150 C404,-40 350,120 262,226 C214,276 150,282 120,238 C96,196 40,176 -30,182 C-120,190 -240,206 -320,166 C-372,136 -390,90 -388,34 Z';
    fill(O, GUM, 0); inside(O, () => {
      fill('M-300,170 C-310,20 -120,-140 90,-172 C200,-184 270,-150 280,-90 C284,0 230,110 170,170 C140,200 120,220 110,260 L-300,260 Z', THROAT, 11);
      fill(`M300,-130 C240,-150 ${190 + j},-140 ${160 + j},-108 C${134 + j},-76 ${166 + j},-46 ${200 + j},-62 C236,-80 260,-80 300,-60 Z`, GUM, 11);
      fill(`M-250,200 C-210,80 -90,20 ${10 + j},36 C${70 + j},50 ${64 + j},100 ${20 + j},112 C-20,122 -30,150 -20,200 Z`, '#f3a9ad', 11); pen('M-130,130 C-90,96 -50,82 -10,80', 8);
      fill('M170,-290 L420,-190 L400,20 L352,0 C352,-90 330,-150 280,-190 C240,-210 200,-216 166,-218 Z', WHITE, 10); for (const d of ['M232,-280 L224,-212', 'M296,-260 L278,-192', 'M356,-206 L322,-152', 'M396,-112 L346,-84']) pen(d, 7);
      fill('M-410,20 L-338,24 C-334,80 -310,116 -262,136 L-290,210 L-410,160 Z', WHITE, 10); for (const d of ['M-400,74 L-334,66', 'M-372,136 L-308,106']) pen(d, 7);
      fill('M128,200 C170,214 214,196 256,150 L300,200 L200,300 L120,270 Z', WHITE, 10); for (const d of ['M184,206 L190,280', 'M226,184 L250,236']) pen(d, 7);
    }); pen(O);
    fill('M372,-166 C366,-214 398,-240 428,-216 C462,-222 474,-180 452,-156 C450,-120 436,-100 412,-96 C400,-120 388,-144 372,-166 Z', LIP, 11); fill('M-214,190 C-140,160 -30,150 84,190 C60,216 0,216 -50,212 C-110,214 -170,216 -214,190 Z', LIP, 11);
    oval(-392, -214, 42, 46, SKIN); hoop(-420, -128, 44, 52); g.restore();
  }
  function yell(m, p, t, blink) { // breath in, blast, head thrown back, then completely worn out
    const e = ez(p, .82, .94) * (1 - ez(p, 3.15, 3.34)), a = ez(p, .15, .7) * (1 - ez(p, .82, .94)), done = p > 3.2 ? 1 - ez(p, 3.8, 4) : 0;
    if (e < .06) { g.save(); g.translate(120 + (a > .6 ? Math.sin(t * 60) * 1.4 : 0) + 8 * a, 308); g.scale(1 + .1 * a, 1 - .1 * a - .06 * done); standing({ ...m, stand: 'shrug', mouth: done ? 'woozy' : a > .1 ? 'hold' : 'tiny', eye: done || a > .5 ? 'shut' : 'open' }, 0, [.5, .1], false, .05 + .1 * a + .16 * done); g.restore(); return; }
    const back = ez(p, 1.95, 2.05), hit = 1 + .16 * Math.exp(-(((p - .97) / .07) ** 2)) + .1 * Math.exp(-(((p - 2.08) / .07) ** 2)), s = (.05 + .148 * e) * hit, X = 100 + 56 * e, Y = 170 + 14 * e, nx = 89 - 9 * back, ny = 257 - 3 * back, k = 34 * Math.sin(t * 30) * back;
    const shake = .02 * Math.sin(t * 37);
    const headNow = () => { g.save(); g.translate(X + 1.3 * Math.sin(t * 57), Y + 1.3 * Math.cos(t * 49)); g.rotate((back < .5 ? .05 : 0) + shake); g.scale(s, s * (1 + .025 * Math.sin(t * 44))); (back < .5 ? screamOut : screamBack)(t); g.restore(); };
    headNow(); // her tiny body goes over the hair, hanging on behind
    const cx = X - 57 - 3 * back, cy = Y + 62 - 3 * back; seg([nx - 3, ny + 2, cx - 1, cy + 1], 10, INK); seg([nx - 3, ny + 2, cx + 3, cy - 1.5], 6.6, SKIN);
    g.save(); g.translate(nx, ny); g.rotate(1.12 + .12 * back); g.scale(.082, .082); g.translate(-520, -800); raised([720, 1010, 800 - k, 1190, 'fist', 0, [612, 838]], 1); legUp([582, HIP + 10], [600, ANKLE - 60 + k], 1, 1, .1); legUp([458, HIP + 10], [430 - 110 * back, ANKLE - 60 - k - 40 * back], 1, -1, -.5 * back); bodyUp(); raised([270, 1010, 190 + k, 1200, 'fist', 0, [436, 846]], -1); g.restore();
  }
function blast(p, t) { if (p < .9 || p > 3.15) return; for (let i = 0; i < 7; i++) { const a = [-2.45, -2.1, -1.75, -.62, .62, 1.15, 1.6][i], q = (t * 3 + i * .37) % 1, r = 104 + 16 * q, L = [156 + r * Math.cos(a), 184 + r * Math.sin(a), 156 + (r + 14) * Math.cos(a), 184 + (r + 14) * Math.sin(a)]; g.globalAlpha = 1 - q; seg(L, 6, INK); seg(L, 2.8, i % 2 ? '#ff5fa8' : GOLD); } g.globalAlpha = 1; }
  function sticker(say, at, now, m) { // chunky cut-out words, slapped on one after the other, and a little taped-on time
    const pop = d => { const q = Math.max(0, Math.min(1, (at - d) / .22)); return q <= 0 ? 0 : 1 + .35 * Math.sin(q * Math.PI) - (1 - q); };
    say.forEach((s, i) => { const z0 = pop(.1 + i * .35); if (!z0) return; g.save(); g.font = "32px 'Gochi Hand', cursive"; const w = g.measureText(s).width, z = Math.min(1, (i ? 190 : 178) / w); g.translate(i ? 236 - w * z / 2 - 6 : 8 + w * z / 2, i ? 57 : 25); g.rotate(i ? .035 : -.06); g.scale(z * z0, z * z0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [dx, dy, l, c] of [[2, 3, 9, '#5a1236'], [0, 0, 8, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = l; g.strokeText(s, dx, dy); } g.fillStyle = i ? '#e3247f' : '#ff5fa8'; g.fillText(s, 0, 0); g.restore(); });
    if (m.tag) { const [x, y, a] = m.tag, s = (now.getHours() % 12 || 12) + ':' + String(now.getMinutes()).padStart(2, '0'); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(20,8,20,.3)'; g.fillRect(-28, -11, 60, 28); g.fillStyle = '#fffdf6'; g.fillRect(-30, -14, 60, 28); g.fillStyle = 'rgba(255,140,196,.85)'; g.save(); g.rotate(-.08); g.fillRect(-13, -20, 26, 10); g.restore(); text(s, 0, 2, 24); g.restore(); }
  }
  function bracelet(t) { // a friendship bracelet strung along the bottom of the screen
    const W = ['', '*', '', 'S', 'A', 'M', 'M', 'Y', '', '*', ''], C = ['#ff5fa8', '#6fcdf2', '#ffd34d', '#8f5be0', '#7ed08a'], y = x => 303 + 7 * (1 - ((x - 120) / 120) ** 2) + .8 * Math.sin(t * Math.PI + x / 30);
    g.beginPath(); for (let x = -4; x <= 244; x += 8) g[x < 0 ? 'moveTo' : 'lineTo'](x, y(x)); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < 10; i++) oval(12 + i * 24, y(12 + i * 24), 5, 5.6, C[i % 5], 1.6);
    W.forEach((q, i) => { const x = i * 24; if (q === '*') { star(x, y(x), 9, '#ffd34d', 0, 1.7); return; } if (!q) { heart(x, y(x), 8.6, INK); heart(x, y(x), 6.4, '#ff5fa8'); return; } g.beginPath(); g.roundRect(x - 7.5, y(x) - 7.5, 15, 15, 3.4); g.fillStyle = WHITE; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.7; g.stroke(); text(q, x, y(x) + .8, 14.5); });
  }
  // ---- a day in her life: a little cartoon intro that plays through and loops ----
  const DAY = [['title', 2.6], ['bed', 3.2], ['coffee', 3.4], ['core', 3.4], ['walk', 2.8], ['desk', 3.2], ['walk2', 2.8], ['salad', 3.2], ['wash', 3.2], ['tv', 3.2], ['bye', 2.8]], DAYLEN = DAY.reduce((a, b) => a + b[1], 0);
  function wallpaper(t, dusk) {
    g.fillStyle = dusk ? '#ffe3d2' : '#fff0f6'; g.fillRect(0, 0, 240, 320); const o = t * 9 % 104, c = dusk ? '#ffc09f' : '#ffc4da', c2 = dusk ? '#ffd0b4' : '#ffd6e6';
    for (let j = -1; j < 5; j++) for (let i = -1; i < 4; i++) { const x = i * 104 + (j % 2 ? 52 : 0) - o + 60, y = j * 82 + 30, r = 21 + 5 * ((i + j) & 1); g.save(); g.translate(x, y); g.rotate(i + j * .7); for (let k = 0; k < 5; k++) { g.save(); g.rotate(k * 1.257); g.beginPath(); g.ellipse(0, -r * .72, r * .5, r * .68, 0, 0, 7); g.fillStyle = c; g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, r * .26, 0, 7); g.fillStyle = '#fff8e2'; g.fill(); g.restore(); if ((i + j) & 1) heart(x + 52, y + 8, 9, c2); else star(x + 52, y + 8, 10, c2); }
  }
  const who = (m, q, x, y, z, look = [0, 0], blink = 0, r = 0) => { F = FITS[m.fit]; g.save(); g.translate(x, y); g.rotate(r); g.scale(z, z); standing({ tilt: 0, ...m }, q, look, blink, m.tilt || 0); g.restore(); };
  const box = (x, y, w, h, r, c, l = 2) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = c; g.fill(); if (l) { g.strokeStyle = INK; g.lineWidth = l; g.stroke(); } };
  const hand = (x, y, a, l, w = 2, c = INK) => seg([x, y, x + l * Math.sin(a), y - l * Math.cos(a)], w, c);
  const SCENE = {
    title(q, t) {
      const L = [...'Sammy']; g.save(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = "84px 'Gochi Hand', cursive"; const W = L.map(c => g.measureText(c).width), w = W.reduce((a, b) => a + b), z = 214 / w; let x = 120 - w * z / 2;
      L.forEach((c, i) => { const p = Math.max(0, Math.min(1, (q - .15 - i * .1) / .25)); if (p) { const k = z * (p + .4 * Math.sin(p * Math.PI)); g.save(); g.translate(x + W[i] * z / 2, 84 + 2.5 * Math.sin(t * 4 + i)); g.rotate(.05 * Math.sin(t * 3 + i * 2)); g.scale(k, k); for (const [d, l, f] of [[3, 15, '#5a1236'], [0, 13, '#ffffff']]) { g.strokeStyle = f; g.lineWidth = l; g.strokeText(c, -W[i] / 2 + d * .7, d); } g.fillStyle = '#ff5fa8'; g.fillText(c, -W[i] / 2, 0); g.restore(); } x += W[i] * z; }); g.restore();
      if (q > .1) text('a day in the life of', 120, 26, 24, '#5a1236'); const u = 230 * (1 - ez(q, .5, .85)); who({ stand: 'wave', fit: 'swoon', eye: 'open', mouth: 'grin' }, t, 120, 312 + u, .84, [-.2, 0], t % 3.6 > 3.45);
    },
    bed(q, t) {
      const ring = q > .9 && q < 2.7, up = ez(q, 1.25, 1.4), j = ring ? Math.sin(t * 70) * 1.6 : 0, shot = Math.max(0, q - 2.65);
      box(20, 152, 156, 110, 26, '#ff9cc6'); box(32, 164, 132, 90, 18, '#ffc4de', 0); box(42, 196, 112, 50, 20, '#ffffff');
      F = FITS.sleepy; g.save(); g.translate(98, 214 - 20 * up - 900 * shot * shot * 3); g.rotate(-.16 * (1 - up) + .02 * Math.sin(t * 1.5)); g.scale(.112, .112); g.translate(-420, -520); hairUp(.5 * up); head({ eye: up ? 'wide' : 'shut', mouth: up ? 'wail' : 'tiny' }, [0, 0], 0, t); g.restore();
      box(14, 244, 168, 64, 14, '#cdb8f2'); g.save(); g.beginPath(); g.roundRect(14, 244, 168, 64, 14); g.clip(); for (let i = 0; i < 12; i++) star(28 + (i % 6) * 29, 268 + (i / 6 | 0) * 25 + (i % 2) * 6, 6, '#fff3b0'); g.restore(); box(10, 238, 176, 17, 8, '#ffffff');
      box(192, 262, 40, 46, 5, '#ffe08a'); oval(212, 284, 2.6, 2.6, INK, 0); g.save(); g.translate(212 + j, 240 - Math.abs(j)); for (const s of [-1, 1]) { oval(s * 11, -18, 8, 6, '#ffd34d', 2, s * .6); seg([s * 10, 14, s * 13, 21], 3, INK); } oval(0, 0, 19, 19, '#ff5fa8', 2.2); oval(0, 0, 14.5, 14.5, '#ffffff', 1.5); text('4:30', 0, 1, 15); g.restore();
      if (ring) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(212, 236, 28 + i * 8 + 2 * Math.sin(t * 40), s < 0 ? 3.5 : -.95, s < 0 ? 4.1 : -.35); g.strokeStyle = '#ff5fa8'; g.lineWidth = 2.6; g.stroke(); }
      if (!up) for (let i = 0; i < 3; i++) { const p = (t * .6 + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(p * Math.PI); text('z', 140 + p * 34, 176 - p * 40, 20 + 14 * p, '#8f5be0'); g.restore(); }
    },
    coffee(q, t, fit = 'sleepy', cups = 1) {
      const love = q > 2, sip = q > .85 && q < 2, jit = love ? Math.sin(t * 50) * (.7 + (cups - 1) * 1.1) : 0;
      if (love) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .2, d = 104 + 6 * Math.sin(t * 22 + i); seg([112 + Math.cos(a) * d, 190 + Math.sin(a) * d * 1.05, 112 + Math.cos(a) * (d + 15), 190 + Math.sin(a) * (d + 15) * 1.05], 3, i % 2 ? '#ffb22e' : '#ff5fa8'); }
      who({ stand: 'coffee', fit, hp: .75 + (q - 2), ...(love ? cups > 3 ? { eye: 'wide', mouth: 'laugh', joy: 1 } : { eye: 'hearts', mouth: 'laugh' } : sip ? { eye: 'happy', mouth: 'tiny' } : { eye: 'open', lids: 2, mouth: 'flat', tilt: .06 }) }, q, 112 + jit, 306, 1, [0, .5]);
    },
    core(q, t) {
      const s = 7 * Math.sin(q * Math.PI * .8), y = 214;
      // the real studio behind her, and a machine like theirs: black carriage with white lines, chrome rails, black handles
      if (BG.studio) g.drawImage(BG.studio, -6, -8, 252, 336); const K = '#20233a', E = '#8fc2ff';
      const pipe = (p, w) => { g.lineCap = g.lineJoin = 'round'; for (const [l, c] of [[w + 2.6, E], [w, '#14162a']]) { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.strokeStyle = c; g.lineWidth = l; g.stroke(); } };
      const slab = (x, Y, w, h, r, c) => { box(x, Y, w, h, r, c, 0); g.strokeStyle = E; g.lineWidth = 1.3; g.stroke(); };
      box(4, y + 101, 232, 4, 2, '#4fb4ff', 0); slab(14, y + 86, 13, 16, 2, K); slab(212, y + 86, 13, 16, 2, K); box(10, y + 75, 222, 4, 2, '#eef4ff', 0); box(10, y + 81, 222, 3.4, 1.7, '#a9b9dc', 0); slab(4, y + 72, 11, 17, 3, K);
      for (const o of [0, 5]) { g.beginPath(); for (let i = 0; i <= 14; i++) g.lineTo(160 + s + i * (52 - s) / 14, y + 65 + o + (i % 2 ? -3 : 3)); g.strokeStyle = o ? '#ffd34d' : '#ff5fa8'; g.lineWidth = 2.2; g.stroke(); }
      pipe([[9, y + 74], [9, y + 40], [20, y + 28]], 4); slab(18 + s, y + 63, 142, 13, 4, K);
      g.beginPath(); g.moveTo(26 + s, y + 53); g.lineTo(152 + s, y + 53); g.lineTo(160 + s, y + 64); g.lineTo(18 + s, y + 64); g.closePath(); g.fillStyle = '#2b2f4c'; g.fill(); g.strokeStyle = E; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = WHITE; g.lineWidth = 1.5; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(26 + s + i * 21, y + 54); g.lineTo(18 + s + i * 23.7, y + 63); g.stroke(); }
      text('[solidcore]', 89 + s, y + 70, 11.5, WHITE); slab(199, y - 34, 24, 108, 6, '#3a3f63');
      who({ stand: 'plank', flat: 1, fit: 'core', eye: q % 2.4 > 1.5 ? 'wink' : 'open', mouth: q % 2.4 > 1.5 ? 'grin' : 'smirk' }, q, 209, y + 10, .69, [-.1, .1], 0, -Math.PI / 2);
      for (let i = 0; i < 6; i++) { const u = (t * .32 + i / 6) % 1, x = [30, 92, 150, 204, 62, 176][i] + 9 * Math.sin(u * 9 + i); g.save(); g.globalAlpha = Math.min(1, 6 * u, 5 * (1 - u)); g.translate(x, 92 + 92 * u); g.rotate(.5 * Math.sin(u * 8 + i)); g.scale(1, .55 + .45 * Math.abs(Math.cos(u * 10 + i))); box(-13, -7.5, 26, 15, 2, '#8fd694', 1.8); oval(0, 0, 5, 5, '#d9f5d6', 0); text('$', 0, .5, 12, '#2f7a3f'); g.restore(); }
    },
    walk(q, t, pm) {
      // a real-looking park sliding by: trees slowly, the path at the speed of her feet
      const go = pm ? -1 : 1, strip = (k, y, h, v) => { const i = BG[k]; if (!i) return; const o = ((go * t * v) % 600 + 600) % 600; for (const x of [o - 600, o]) if (x < 240 && x > -600) g.drawImage(i, x, y, 600.5, h); };
      g.fillStyle = '#9cc79a'; g.fillRect(0, 0, 240, 320); strip('trail', -6, 250, 13); strip('path', 232, 90, 62);
      if (pm) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e9b0a0'; g.fillRect(0, 0, 240, 320); g.globalCompositeOperation = 'screen'; const h = g.createRadialGradient(196, 128, 4, 196, 128, 190); h.addColorStop(0, 'rgba(255,176,92,.95)'); h.addColorStop(.25, 'rgba(255,132,84,.45)'); h.addColorStop(1, 'rgba(255,110,120,0)'); g.fillStyle = h; g.fillRect(0, 0, 240, 320); g.restore(); }
      g.fillStyle = 'rgba(20,10,10,.4)'; g.beginPath(); g.ellipse(122, 308, 44, 5.5, 0, 0, 7); g.fill();
      g.save(); if (pm) { g.translate(240, 0); g.scale(-1, 1); } who({ stand: 'walk', tread: 1, fit: pm ? 'stroll2' : 'stroll', eye: pm ? 'open' : 'happy', lids: pm ? 2 : 0, sh: 60, mouth: pm ? 'smirk' : 'grin' }, q, 122, 308, .98, [-.7, 0]); g.restore();
    },
    walk2(q, t) { SCENE.walk(q, t, 1); },
    desk(q, t) {
      const h = 9 + 8 * ez(q, .35, 2.7), done = q > 2.7; box(172, 96, 58, 58, 29, '#ffffff', 2.4); for (let i = 0; i < 12; i++) hand(201 + 23 * Math.sin(i * .5236), 125 - 23 * Math.cos(i * .5236), i * .5236, 3, 1.8); hand(201, 125, h * .5236, 13, 3.4); hand(201, 125, h * 6.283, 20, 2.2, '#ff5fa8'); oval(201, 125, 2.6, 2.6, INK, 0);
      who({ stand: 'type', flat: 1, fit: 'work', ...(done ? { eye: 'happy', mouth: 'laugh' } : q > 1.5 ? { eye: 'open', lids: 2, mouth: 'flat' } : { eye: 'open', mouth: 'grin' }), tilt: q > 1.5 && !done ? .07 : 0 }, q, 106, 306 - (done ? 12 : 0), 1, done ? [0, 0] : [.75, -.6]);
      box(4, 236, 232, 16, 4, '#ffb3d1', 2.4); for (const x of [14, 206]) box(x, 252, 20, 66, 2, '#ff8cc4', 2.2); g.save(); g.translate(106 + (done ? 0 : Math.sin(t * 38) * .5), 207); g.scale(.128, .128); g.translate(-645, -1110); laptop(); g.restore();
      box(182, 212, 22, 24, 4, '#ffffff'); g.beginPath(); g.arc(205, 223, 6, -1.4, 1.4); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); heart(193, 224, 5, '#ff5fa8');
    },
    leaf(x, y, r, c, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); for (let i = 0; i <= 40; i++) { const v = i * Math.PI / 20, w = r * (1 + .13 * Math.sin(v * 7)); g.lineTo(Math.cos(v) * w * 1.25, Math.sin(v) * w * .8); } g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); seg([-r * .9, 0, r * .8, 0], 1.6, '#e4f7c4'); for (const o of [-.4, .1, .5]) { seg([o * r, 0, (o + .3) * r, -r * .4], 1.2, '#e4f7c4'); seg([o * r, 0, (o + .3) * r, r * .4], 1.2, '#e4f7c4'); } g.restore(); },
    tomato(x, y, r) { oval(x, y, r, r, '#f0483e', 2); oval(x, y, r * .74, r * .74, '#ff8d7a', 0); for (let i = 0; i < 4; i++) oval(x + Math.cos(i * 1.57 + .5) * r * .4, y + Math.sin(i * 1.57 + .5) * r * .4, r * .2, r * .14, '#ffe08a', 0); },
    fork(x, y, a, bite) { g.save(); g.translate(x, y); g.rotate(a); for (const [w, c] of [[6.4, INK], [3, '#e6e9f2']]) { seg([0, 6, 0, 52], w, c); seg([-6, 6, 6, 6], w, c); for (const o of [-6, 0, 6]) seg([o, 6, o, -9], w - .4, c); } if (bite) { SCENE.leaf(1, -6, 11, '#7cc95a', .3); SCENE.tomato(-5, -12, 6); } g.restore(); },
    salad(q, t) {
      // dinner: the biggest bowl of salad there is, two bites, all hearts
      const T = [.55, 1.75], b = q < 1.65 ? 0 : 1, u = q - T[b], up = u < 0 ? 0 : ez(u, 0, .38) * (1 - ez(u, .56, .86)), full = u > -.3 && u < .5, chew = u > .5 && u < 1.08, end = q > 2.85, bob = chew ? 1.6 * Math.abs(Math.sin(t * 17)) : 0;
      who({ stand: 'type', flat: 1, fit: 'swoon', hp: 1.3 + q * .3, ...(up > .55 && full ? { eye: 'happy', mouth: 'laugh' } : chew ? { eye: 'happy', mouth: Math.sin(t * 17) > 0 ? 'tiny' : 'grin' } : { eye: 'hearts', mouth: 'laugh' }), tilt: chew ? .05 * Math.sin(t * 8) : .02 }, q, 104, 298 + bob, 1, [0, .5]);
      box(0, 282, 240, 60, 2, '#ffb3d1', 2.4); for (let i = 0; i < 12; i++) box(i * 22 + 4, 296, 11, 40, 2, '#ffd3e5', 0);
      const j = i => ((i + Math.floor(q * 2.5)) % 3) - 1, G = ['#5fb548', '#8ed063', '#4a9d43', '#a9dc72'];
      [[42, 218, 17], [66, 206, 18], [98, 200, 19], [130, 203, 18], [160, 209, 18], [184, 219, 16], [54, 226, 16], [84, 216, 18], [116, 214, 19], [148, 219, 18], [174, 228, 15], [72, 230, 15], [104, 229, 16], [134, 231, 16]].forEach(([x, y, r], i) => SCENE.leaf(x + 4, y + j(i), r, G[i % 4], i * 1.3));
      SCENE.tomato(62, 217 + j(2), 10); SCENE.tomato(136, 210 + j(5), 11); SCENE.tomato(180, 227 + j(7), 9); SCENE.tomato(102, 225 + j(1), 9);
      for (const [x, y, i] of [[86, 205, 3], [160, 222, 6], [44, 230, 8]]) { oval(x, y + j(i), 10, 9, '#4f9a45', 2); oval(x, y + j(i), 7.6, 6.8, '#dff3bd', 0); for (let k = 0; k < 5; k++) oval(x + 3.6 * Math.cos(k * 1.257), y + j(i) + 3.2 * Math.sin(k * 1.257), 1, 1, '#9fca7a', 0); }
      for (const [x, y, i] of [[116, 199, 4], [78, 226, 9], [152, 204, 10]]) { g.save(); g.translate(x, y + j(i)); g.rotate(i); box(-5.5, -5.5, 11, 11, 2.5, '#e9b765', 2); g.restore(); }
      g.beginPath(); g.moveTo(22, 232); g.lineTo(210, 232); g.bezierCurveTo(206, 282, 172, 304, 116, 304); g.bezierCurveTo(60, 304, 26, 282, 22, 232); g.closePath(); g.fillStyle = '#ff5fa8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.6; g.stroke(); box(16, 226, 200, 13, 6.5, '#ff9cc6', 2.4); heart(116, 270, 15, '#ffffff');
      // her arm brings the fork up out of the bowl
      const a = .3 - 1.2 * up, hx = 172 - 34 * up, hy = 204 - 28 * up, fx = hx + Math.sin(a) * 44, fy = hy - Math.cos(a) * 44, ex = 186 - 8 * up, ey = 232 - 16 * up;
      SCENE.fork(fx, fy, a, full || (u >= .5 && b === 0 && q > 1.45)); for (const [w, c] of [[16.4, INK], [12, SKIN]]) seg2([[127, 186], [ex, ey], [hx, hy]], w, c); oval(hx, hy, 9.5, 9, SKIN, 2.2); for (let k = 0; k < 3; k++) { oval(hx - 7 + k * .6, hy - 5 + k * 5, 4.6, 2.9, SKIN, 1.6); oval(hx - 10 + k * .6, hy - 5 + k * 5, 2, 1.8, '#ff8cc4', 0); }
      if (end || q < .5) for (let i = 0; i < 5; i++) { const v = ((end ? q - 2.85 : q) * 1.4 + i * .17) % 1, r = 8 * Math.sin(v * Math.PI); if (r > 1) { heart([24, 206, 44, 190, 220][i], 190 - 90 * v, r, i % 2 ? '#ff8cc4' : '#ff2f62'); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke(); } }
    },
    wash(q, t) { // robe on, hair in a towel, scrubbing the day off
      const f = q < 1.75 ? Math.min(1, .55 + q) : Math.max(0, 1 - (q - 1.75) / .25), sp = q - 1.75, clean = q > 2.15;
      who({ stand: 'wash', flat: 1, fit: 'robe', foam: f, eye: clean ? 'open' : 'happy', mouth: clean ? 'laugh' : 'grin', tilt: clean ? .04 : .045 * Math.sin(t * 6.5) }, q, 112, 334, 1, [-.1, .1], q > 2.7 && q < 2.85);
      box(-4, 266, 248, 70, 2, '#fff7fb', 2.4); for (let i = 0; i < 6; i++) box(6 + i * 40, 284, 34, 40, 3, '#ffd3e5', 0); oval(112, 270, 74, 11, '#ffffff', 2.4); oval(112, 271, 62, 7, '#bfe6fb', 1.6);
      for (const [w, c] of [[11, INK], [6.4, '#cfd6e4']]) { seg2([[204, 268], [204, 236], [198, 228], [178, 228], [172, 236]], w, c); seg([204, 250, 218, 246], w, c); } if (q < 2.1) for (const [w, c] of [[6, '#8fd0f5'], [2.4, '#e6f7ff']]) seg([172, 241, 172 + .6 * Math.sin(t * 30), 268], w, c);
      box(10, 236, 17, 30, 4, '#ff8cc4', 2); box(14, 228, 9, 9, 2, '#ffffff', 2); heart(18.5, 251, 4.5, '#ffffff'); box(32, 246, 15, 20, 4, '#b48cf0', 2); box(30, 241, 19, 6, 2, '#ffd34d', 1.8);
      if (!clean) for (let i = 0; i < 6; i++) { const v = (t * .7 + i * .17) % 1, r = (3 + i % 3 * 1.6) * Math.min(1, 5 * (1 - v)); if (r > 1) { oval([40, 186, 58, 200, 28, 172][i] + 5 * Math.sin(v * 8 + i), 210 - 92 * v, r, r, '#e4f4ff', 1.6); } }
      if (sp > 0 && sp < .55) for (let i = 0; i < 12; i++) { const a = -2.9 + i * .24, d = 40 + 130 * sp, x = 104 + Math.cos(a) * d * 1.05, y = 200 + Math.sin(a) * d + 190 * sp * sp, z = 5.4 * (1 - sp); g.beginPath(); g.moveTo(x, y - z * 1.7); g.quadraticCurveTo(x + z * 1.5, y + z, x, y + z); g.quadraticCurveTo(x - z * 1.5, y + z, x, y - z * 1.7); g.fillStyle = '#7cc4f2'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke(); }
      if (clean) for (const [x, y, z, i] of [[36, 150, 11, 0], [188, 138, 13, 1], [200, 196, 9, 2], [26, 206, 8, 3]]) { const k = z * (.55 + .45 * Math.sin(t * 9 + i * 1.7)); star(x, y, k, i % 2 ? '#ffffff' : '#ffd34d', t, 1.6); }
    },
    tv(q, t, off = 0, reach = 0) { // in bed with her phone, and the tv on
      box(8, 152, 150, 116, 26, off ? '#b8839f' : '#ff9cc6'); box(20, 164, 126, 90, 18, off ? '#c69bb0' : '#ffc4de', 0); box(30, 192, 108, 54, 20, '#ffffff');
      // the lamp on the wall, with a cord to pull
      seg([200, 146, 200, 128], 5, INK); g.beginPath(); g.moveTo(186, 100); g.lineTo(214, 100); g.lineTo(226, 132); g.lineTo(174, 132); g.closePath(); g.fillStyle = off ? '#9a8a78' : '#ffe08a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); const cy = 166 + (reach > .7 && !off ? 7 : 0); seg([186, 133, 186, cy], 1.8, INK); oval(186, cy + 3, 4, 4, '#ff5fa8', 1.8); if (!off) for (const a of [-.9, -.3, .3, .9]) seg([200 + Math.sin(a) * 36, 116 + Math.cos(a) * 30, 200 + Math.sin(a) * 46, 116 + Math.cos(a) * 40], 2.6, '#ffc72e');
      // tv on its little table
      box(166, 268, 70, 46, 4, '#c9a5ff'); box(176, 280, 50, 12, 3, '#e4d4ff', 1.6); oval(201, 286, 2, 2, INK, 0); seg([192, 264, 210, 264], 7, INK); box(162, 206, 76, 56, 7, '#2b2230'); const n = Math.floor(q / .53) % 4; box(168, 212, 64, 44, 3, off ? '#3b3348' : ['#7fd3f7', '#ffd34d', '#ff8cc4', '#a98bf0'][n], 0);
      if (!off) { const b = 3 * Math.sin(t * 11); if (n === 0) { oval(200, 240 + b * .4, 13, 12, '#ffffff', 1.8); for (const e of [-1, 1]) { oval(200 + e * 9, 228 + b * .4, 4, 7, '#ffffff', 1.8, e * .3); oval(200 + e * 4.5, 238 + b * .4, 1.6, 2, INK, 0); } oval(200, 243 + b * .4, 2.2, 1.6, '#ff5fa8', 0); } if (n === 1) star(200, 234, 15 + b * .5, '#ffffff', b * .05, 2); if (n === 2) { heart(200, 233, 13 + b * .6, '#ff2f62'); g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke(); } if (n === 3) for (const k of [0, 1, 2]) { oval(184 + k * 16, 242 + (k - 1) * b, 4.6, 3.6, '#ffffff', 1.6); seg([188 + k * 16, 241 + (k - 1) * b, 188 + k * 16, 225 + (k - 1) * b], 2, INK); } }
      // her
      const tele = q > 1.1 && q < 2.25; F = FITS.sleepy; g.save(); g.translate(82, 204); g.rotate(tele && !reach ? .05 : -.02); g.scale(.112, .112); g.translate(-420, -520); hairUp(.4); head(off ? { eye: 'shut', mouth: 'smirk' } : reach ? { eye: 'open', mouth: 'grin' } : { eye: 'open', mouth: tele ? 'laugh' : 'smirk' }, reach ? [.75, -.5] : tele ? [.8, .55] : [.2, .85], 0, t); g.restore();
      box(2, 256, 162, 60, 14, off ? '#9d8fc0' : '#cdb8f2'); g.save(); g.beginPath(); g.roundRect(2, 256, 162, 60, 14); g.clip(); for (let i = 0; i < 12; i++) star(16 + (i % 6) * 27, 280 + (i / 6 | 0) * 21 + (i % 2) * 6, 6, '#fff3b0'); g.restore(); box(0, 249, 166, 16, 8, '#ffffff');
      const slv = p => { for (const [w, c] of [[17, INK], [12.4, '#cdb8f2']]) seg2(p, w, c); }, paw = (x, y) => { oval(x, y, 8.4, 8, SKIN, 2.1); };
      if (reach) { const hx = 118 + 64 * reach, hy = 244 - 72 * reach; slv([[122, 254], [134 + 8 * reach, 232 - 14 * reach], [hx - 7, hy + 8]]); paw(hx, hy); for (const k of [0, 1, 2]) oval(hx + 2 + k * 2.4, hy - 6 + k * 4, 4.6, 2.6, SKIN, 1.5); }
      if (!off) { const px = reach ? 66 : 92, py = reach ? 252 - 6 : 240; slv([[px - 30, 262], [px - 16, py + 12]]); if (!reach) slv([[px + 30, 262], [px + 16, py + 12]]); box(px - 13, py - 23, 26, 44, 5, '#ff5fa8', 2.2); oval(px - 6, py - 16, 3.6, 3.6, INK, 0); oval(px - 6, py - 16, 1.4, 1.4, '#8fc2ff', 0); heart(px + 1, py + 2, 6, '#ffffff'); paw(px - 14, py + 9); if (!reach) paw(px + 14, py + 9); for (const e of reach ? [-1] : [-1, 1]) for (const k of [0, 1, 2]) oval(px + e * 9, py + 3 + k * 5.4, 5.4, 2.5, SKIN, 1.4); }
      if (!off && !reach && !tele) for (let i = 0; i < 4; i++) { const v = (q * .9 + i * .25) % 1, r = 5.5 * Math.sin(v * Math.PI); if (r > 1) { heart(112 + 7 * Math.sin(v * 7 + i) + i * 4, 222 - 46 * v, r, i % 2 ? '#ff8cc4' : '#ff2f62'); g.strokeStyle = INK; g.lineWidth = 1.5; g.stroke(); } }
    },
    bye(q, t) { const off = q > .58; SCENE.tv(off ? 1 : q, off ? 0 : t, off, off ? 0 : Math.max(.05, ez(q, 0, .4))); }
  };
  const CAP = { bed: ['4:30 am', 'noooo'], coffee: ['coffee is', 'a MUST'], core: ['5:30 am', 'easy money'], walk: ['2 miles', 'before work'], desk: ['9 to 5', 'click click'], walk2: ['5 pm', 'walk again!'], salad: ['best part:', 'SALAD!'], wash: ['skincare', 'time'], tv: ['phone AND', 'tv time'], bye: ['ok', 'bye!'] };
  // ---- made-up scenes: a small recipe in, a 4 second loop out. Everything repeats every 4 seconds ----
  const KIT = { bg: ['office', 'airport', 'beach', 'castle', 'kitchen', 'madrid', 'studio', 'park'], pose: ['hold', 'wave', 'chill', 'dance', 'jump', 'walk', 'shrug', 'giggle', 'type', 'surf', 'coffee', 'juice', 'concert', 'swoon', 'wash'],
    eye: ['open', 'wide', 'happy', 'hearts', 'cry', 'shut', 'wink'], mouth: ['grin', 'laugh', 'smirk', 'flat', 'o', 'wail', 'tiny', 'tongue', 'woozy', 'hold'], shoes: ['mega', 'heel', 'heel2', 'sunset', 'sneaker', 'silver', 'runner', 'black', 'cowgirl', 'glitter', 'socks', 'uggs'],
    fit: ['swoon', 'monday', 'jet2', 'jet3', 'beach', 'core', 'stroll', 'stroll2', 'park', 'park2', 'party2', 'work', 'robe', 'sleepy', 'era'], art: ['heart', 'star', 'castle', 'mouse', 'none'], move: ['none', 'bob', 'sway', 'spin', 'pulse', 'rise', 'fall', 'left', 'right', 'shake'], fx: ['none', 'hearts', 'confetti', 'sparkles', 'snow', 'rain', 'notes', 'bubbles', 'money'] };
  const pairs = d => { const out = []; let k = 'M', X = 0, Y = 0; for (const [, c, a] of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)) { k = c; const v = (a.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number); if (k === 'H') { X = v.at(-1) ?? X; out.push([X, Y]); } else if (k === 'V') { Y = v.at(-1) ?? Y; out.push([X, Y]); } else if (k === 'A') for (let i = 0; i + 6 < v.length; i += 7) out.push([X, Y] = [v[i + 5], v[i + 6]]); else if (k >= 'A' && k <= 'Z') for (let i = 0; i + 1 < v.length; i += 2) out.push([X, Y] = [v[i], v[i + 1]]); else if (k === 'm' && !out.length && v.length > 1) out.push([X, Y] = v); } return out; };
  const slide = (d, x, y) => { let first = true; return d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi, (_, c, a) => { const v = (a.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(Number), start = first; first = false; const up = c < 'a'; v.forEach((n, i) => { if (c === 'H') v[i] = n + x; else if (c === 'V') v[i] = n + y; else if (c === 'A') { if (i % 7 === 5) v[i] = n + x; if (i % 7 === 6) v[i] = n + y; } else if (up || (c === 'm' && start && i < 2)) v[i] = n + (i % 2 ? y : x); }); return c + v.map(n => Math.round(n * 10) / 10).join(','); }); };
  function settle(b) { // some things come drawn around 0,0 instead of where they belong on the screen: move those into place
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const see = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
    for (const h of b.shapes) { if (h.d) pairs(h.d).forEach(p => see(...p)); if (h.o) { see(h.o[0] - h.o[2], h.o[1] - h.o[3]); see(h.o[0] + h.o[2], h.o[1] + h.o[3]); } if (h.r) { see(h.r[0], h.r[1]); see(h.r[0] + h.r[2], h.r[1] + h.r[3]); } if (h.t) see(h.x, h.y); }
    const [X, Y] = b.at, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; if (!(x0 < 1e9) || x0 > 12 || y0 > 12 || Math.hypot(cx, cy) >= Math.hypot(cx - X, cy - Y)) return b;
    for (const h of b.shapes) { if (h.d) h.d = slide(h.d, X, Y); if (h.o) { h.o[0] += X; h.o[1] += Y; } if (h.r) { h.r[0] += X; h.r[1] += Y; } if (h.t) { h.x += X; h.y += Y; } } return b;
  }
  function clean(o) { // whatever comes in, only plain numbers, colours and known words come out
    o = o && typeof o === 'object' ? o : {}; let left = 160; const n = (v, a, b, d) => { v = Number(v); return Number.isFinite(v) ? Math.round(Math.max(a, Math.min(b, v)) * 10) / 10 : d; }, c = (v, d) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ? v : d, one = (k, v, d) => KIT[k].includes(v) ? v : d, words = (v, k) => String(v ?? '').replace(/[^\x20-\x7e]/g, '').trim().slice(0, k), arr = v => Array.isArray(v) ? v : [];
    const shape = q => { if (!q || left-- <= 0) return null; const z = { f: q.f === 'none' ? 'none' : c(q.f, '#ffffff'), w: n(q.w, 0, 12, 2), k: c(q.k, INK) }; if (q.a !== undefined) z.a = n(q.a, .1, 1, 1);
      if (typeof q.d === 'string' && /^\s*M[-MLHVCSQTAZ0-9 ,.e]+$/i.test(q.d)) z.d = q.d.slice(0, 900); else if (Array.isArray(q.o)) z.o = [0, 1, 2, 3].map(i => n(q.o[i] ?? q.o[2], i > 1 ? .5 : -320, 320, 5)); else if (Array.isArray(q.r)) z.r = [0, 1, 2, 3, 4].map(i => n(q.r[i], i > 1 ? 0 : -320, 400, 0)); else if (q.t) { z.t = words(q.t, 18); z.x = n(q.x, -240, 260, 0); z.y = n(q.y, -320, 330, 0); z.s = n(q.s, 6, 60, 16); } else return null; return z; };
    const group = q => { const l = arr(q?.shapes).map(shape).filter(Boolean); return l.length ? { at: [n(q.at?.[0], -240, 260, 120), n(q.at?.[1], -320, 330, 160)], move: one('move', q.move, 'none'), shapes: l } : null; }, groups = v => arr(v).slice(0, 12).map(group).filter(Boolean);
    const u = o.outfit || {}, z = { name: words(o.name, 40), say: [words(o.say?.[0], 18), words(o.say?.[1], 18)], bg: typeof o.bg === 'string' ? one('bg', o.bg, 'park') : { top: c(o.bg?.top, '#ffd9ea'), bottom: c(o.bg?.bottom, '#fff0f6'), floor: c(o.bg?.floor, null), y: n(o.bg?.y, 150, 312, 270) },
      pose: one('pose', o.pose, 'wave'), eye: one('eye', o.eye, 'happy'), mouth: one('mouth', o.mouth, 'grin'), x: n(o.x, -60, 60, 0), size: n(o.size, .6, 1.1, .95), sweat: o.sweat ? 1 : 0, shades: o.shades ? 1 : 0, fx: one('fx', o.fx, 'none'), outfit: { base: one('fit', u.base, 'swoon'), top: c(u.top, null), skirt: c(u.skirt, null), art: one('art', u.art, null), shoes: one('shoes', u.shoes, null) } };
    z.held = groups(o.held); z.hat = groups(o.hat); z.behind = groups(o.behind).map(settle); z.front = groups(o.front).map(settle); return z;
  }
  function bits(L, q) {
    const A = Math.PI * 2; for (const b of L) { const [x, y] = b.at, m = b.move, s = Math.sin(q * A / 2 + x * .05), v = (q / 4 + ((x * 7 + y * 3) % 97) / 97) % 1; g.save();
      if (m === 'bob') g.translate(0, 3.5 * s); if (m === 'rise') g.translate(6 * Math.sin(q * A / 2), 60 - 120 * v); if (m === 'fall') g.translate(0, 340 * v - 170); if (m === 'left') g.translate(170 - 340 * v, 0); if (m === 'right') g.translate(340 * v - 170, 0); if (m === 'shake') g.translate(1.6 * Math.sin(q * A * 6), 0);
      if (m === 'sway' || m === 'spin' || m === 'pulse') { g.translate(x, y); if (m === 'sway') g.rotate(.09 * s); else if (m === 'spin') g.rotate(q * A / 4); else { const k = 1 + .09 * Math.sin(q * A); g.scale(k, k); } g.translate(-x, -y); }
      if (m === 'rise') g.globalAlpha = Math.min(1, 5 * v, 5 * (1 - v));
      for (const h of b.shapes) { g.save(); if (h.a) g.globalAlpha *= h.a; g.lineCap = g.lineJoin = 'round';
        if (h.t) { g.font = h.s + "px 'Gochi Hand', cursive"; g.textAlign = 'center'; g.textBaseline = 'middle'; if (h.w) { g.strokeStyle = h.k; g.lineWidth = h.w * 1.6; g.strokeText(h.t, h.x, h.y); } if (h.f !== 'none') { g.fillStyle = h.f; g.fillText(h.t, h.x, h.y); } g.restore(); continue; }
        const P = h.d ? new Path2D(h.d) : new Path2D; if (h.o) P.ellipse(h.o[0], h.o[1], h.o[2], h.o[3], 0, 0, 7); if (h.r) P.roundRect(h.r[0], h.r[1], h.r[2], h.r[3], Math.min(h.r[4], h.r[2] / 2, h.r[3] / 2));
        if (h.f !== 'none') { g.fillStyle = h.f; g.fill(P); } if (h.w) { g.strokeStyle = h.k; g.lineWidth = h.w; g.stroke(P); } g.restore(); } g.restore(); }
  }
  function madeBack(r) { // the part that never moves
    if (typeof r.bg === 'string') { if (r.bg === 'park') { if (BG.trail) g.drawImage(BG.trail, -150, -6, 600, 250); if (BG.path) g.drawImage(BG.path, -150, 232, 600, 90); } else if (BG[r.bg]) g.drawImage(BG[r.bg], -6, -8, 252, 336); }
    else { const G = g.createLinearGradient(0, 0, 0, 320); G.addColorStop(0, r.bg.top); G.addColorStop(1, r.bg.bottom); g.fillStyle = G; g.fillRect(0, 0, 240, 320); if (r.bg.floor) { g.fillStyle = r.bg.floor; g.fillRect(0, r.bg.y, 240, 320 - r.bg.y); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(-4, r.bg.y); g.lineTo(244, r.bg.y); g.stroke(); } }
    bits(r.behind.filter(b => b.move === 'none'), 0);
  }
  function madeFront(r, q) { // q runs from 0 to 4 and then starts again
    clock = q; bits(r.behind.filter(b => b.move !== 'none'), q);
    const u = r.outfit, f = { ...FITS[u.base] }; if (u.top) { if (f.sleeve === f.top) f.sleeve = u.top; f.top = u.top; } if (u.skirt) { f.shorts = f.stripe = u.skirt; if (f.skirt) f.plain = 1; } if (u.art) f.art = u.art; if (u.shoes) { if (u.shoes === 'uggs') delete f.kick; else f.kick = u.shoes; } if (r.shades) f.shades = 1; if (r.hat.length) { delete f.ears; delete f.flower; delete f.towel; delete f.bun; } FITS.made = f;
    const was = pick; pick = null; who({ stand: r.pose, fit: 'made', eye: r.eye, mouth: r.mouth, sweat: r.sweat, held: r.held, hat: r.hat, sh: 0, hp: 2, foam: r.pose === 'wash' ? 1 : 0 }, q, 120 + r.x, 306, r.size, [.5 * Math.sin(q * Math.PI / 2), .05], q > 3.82); pick = was;
    bits(r.front, q); const n = { hearts: 9, confetti: 26, sparkles: 9, snow: 26, rain: 24, notes: 6, bubbles: 9, money: 8 }[r.fx] || 0;
    for (let i = 0; i < n; i++) { const k = 1 + i % 2, v = (q / 4 * k + i * .618) % 1, x = (i * 53 + 17) % 232 + 4, e = Math.min(1, 6 * v, 6 * (1 - v)); g.save();
      if (r.fx === 'hearts') { g.translate(x + 7 * Math.sin(v * 7 + i), 300 - 230 * v); heart(0, 0, (5 + i % 4 * 1.7) * e, ['#ff2f62', '#ff8cc4', '#ffffff'][i % 3]); g.strokeStyle = INK; g.lineWidth = 1.5; if (e > .4) g.stroke(); }
      if (r.fx === 'confetti') { g.translate(x + 8 * Math.sin(v * 9 + i), -8 + 336 * v); g.rotate(v * A6 * k + i); g.fillStyle = ['#ff5fa8', '#ffc72e', '#7c4fd0', '#3fa7e0', '#ffffff'][i % 5]; g.fillRect(-4, -2.4, 8, 4.8); }
      if (r.fx === 'sparkles' && Math.sin(q * Math.PI + i * 1.9) > .15) star([24, 214, 40, 200, 16, 224, 60, 184, 120][i], [120, 100, 210, 180, 270, 250, 80, 90, 74][i], Math.max(.1, 9 * Math.sin(q * Math.PI + i * 1.9)), i % 2 ? '#ffffff' : '#ffd34d', 0, 1.6);
      if (r.fx === 'snow') oval(x + 9 * Math.sin(v * 6 + i), -6 + 332 * v, 2 + i % 3, 2 + i % 3, '#ffffff', 0);
      if (r.fx === 'rain') { const y = -20 + 360 * ((q / 4 * 5 + i * .618) % 1); seg([x, y, x - 3, y + 13], 2.2, '#8fd0f5'); }
      if (r.fx === 'bubbles') { const z = (4 + i % 4 * 2) * e; if (z > 1) oval(x + 6 * Math.sin(v * 8 + i), 300 - 260 * v, z, z, '#e4f4ff', 1.6); }
      if (r.fx === 'money') { g.translate(x + 10 * Math.sin(v * 7 + i), -14 + 350 * v); g.rotate(.5 * Math.sin(v * 9 + i)); box(-12, -7, 24, 14, 2, '#8fd694', 1.6); oval(0, 0, 4, 4, '#4f9d5a', 0); }
      if (r.fx === 'notes') { g.globalAlpha = e; g.translate([26, 214, 44, 200, 18, 222][i] + 6 * Math.sin(v * 6), 280 - 150 * v); oval(0, 0, 5, 4, ['#ff5fa8', '#7c4fd0', '#3fa7e0'][i % 3], 1.5); seg([4.4, -1, 4.4, -17], 2.4, INK); seg([4.4, -17, 11, -13], 2.4, INK); }
      g.restore(); }
    if (r.say[0] || r.say[1]) sticker(r.say.map(w => w || ' '), 9, null, {});
  }
  const A6 = Math.PI * 4;
  const stage = (ctx, scale, f) => { g = ctx; g.save(); g.scale(scale, scale); g.lineCap = g.lineJoin = 'round'; f(); g.restore(); };
  const made = { KIT, clean, back: (ctx, r, k = 1) => stage(ctx, k, () => madeBack(r)), front: (ctx, r, q, k = 1) => stage(ctx, k, () => madeFront(r, q)) };
  const NIGHTEYES = [[64, 195, 9], [84, 191.5, 10.6]];
  function story(at, t) {
    let q = at % DAYLEN, i = 0; while (q >= DAY[i][1]) q -= DAY[i++][1]; const [k, len] = DAY[i], next = k !== 'tv' && k !== 'bye', out = next ? ez(q, len - .2, len) : 0, into = i > 1 && k !== 'bye' ? 1 - ez(q, 0, .2) : 0;
    wallpaper(t + (out - into) * 6, k === 'walk2' || k === 'tv' || k === 'bye'); g.save(); g.translate(-260 * out + 260 * into, 0); SCENE[k](q, t); g.restore();
    if (out || into) for (let j = 0; j < 9; j++) { const y = 70 + j * 27 + 9 * hash(j), x = 60 + 60 * hash(j + 5); seg([x, y, x + 90 + 40 * hash(j + 9), y], 2.2, INK); }
    if (k === 'bye' && q > .58) { // lights off: only her eyes, and then not even those
      g.fillStyle = 'rgba(8,12,48,.81)'; g.fillRect(0, 0, 240, 320); if (q < 1.7 && !(q > 1.1 && q < 1.24)) for (const [x, y, w] of NIGHTEYES) { oval(x, y, w, w, '#ffffff', 0); oval(x, y, 3.2, 3.2, INK, 0); }
    }
    if (CAP[k]) sticker(CAP[k], q - (k === 'bye' ? .75 : .1), null, {}); if (k === 'bye' && q > 2.1) { g.globalAlpha = Math.min(1, (q - 2.1) / .5); g.fillStyle = '#05060f'; g.fillRect(0, 0, 240, 320); g.globalAlpha = 1; } if (k === 'title' && q < .3) { g.globalAlpha = 1 - q / .3; g.fillStyle = '#05060f'; g.fillRect(0, 0, 240, 320); g.globalAlpha = 1; }
  }
  function mug(x, y, t) { for (const i of [-1, 0, 1]) { const w = 16 * Math.sin(t * 6 + i); pen(`M${Math.round(x + i * 44)},${Math.round(y - 130)} q${Math.round(w)},-34 0,-64 q${Math.round(-w)},-30 0,-58`, 11, '#ffffff'); } g.beginPath(); g.arc(x + 104, y, 50, -1.4, 1.4); g.strokeStyle = INK; g.lineWidth = 40; g.stroke(); g.strokeStyle = '#ff5fa8'; g.lineWidth = 17; g.stroke(); g.beginPath(); g.roundRect(x - 104, y - 108, 208, 220, 34); g.fillStyle = '#ff5fa8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 13; g.stroke(); oval(x, y - 104, 98, 24, '#6a3d22', 12); heart(x, y + 14, 46, '#ffffff'); }
  // ---- playing with her: touch does things, and when nobody does she entertains herself ----
  const P = { act: 'idle', at: 0, fx: 0, fy: 0, down: 0, pokes: 0, pokeAt: -9, shoe: 0, mug: null, bored: 6, job: 0, cups: 0, cupAt: -99, last: '', hello: 0 };
  const SHOES = ['mega', 'heel', 'cowgirl', 'sneaker', 'glitter', 'sunset', 'silver', 'heel2'], HELLO = [['hiii', "i'm sammy"], ['ok so', 'now what'], ['need more', 'coffee'], ['is that', 'coffee?'], ['when can', 'i retire?'], ['love these', 'shoes']];
  const ACT = {
    idle: { len: 1e9 }, hey: { len: 1.6, say: ['oh', 'hey!'] }, tickle: { len: 2.2, say: ['hahaha', 'STOP!'] }, poke: { len: 1.9, say: ['um,', 'excuse me?'] }, yell: { len: 3.9, via: 'yell', say: ['stop', 'POKING ME!'] },
    pet: { len: 3.2, say: ['aww', 'i love you'] }, shoes: { len: 2.67, say: ['ooh', 'new shoes!'] }, spin: { len: 1.1, then: 'dizzy' }, dizzy: { len: 3.2, say: ['whoa', 'too fast'] }, coffee: { len: 2.9, say: ['COFFEE', 'finally!'] },
    disco: { len: 20, own: 1, say: ['random', 'DANCING!'] }, day: { len: DAYLEN, via: 'day' }, ooo: { len: 6, via: 'shades', own: 1 }, aloha: { len: 6, via: 'hawaii', own: 1 }, parks: { len: 6, via: 'disney', own: 1 }, monday: { len: 3.9, via: 'yell', own: 1 }, meetings: { len: 5, via: 'dizzy', own: 1 },
    made0: { len: 8, own: 1, made: 0 },
    made1: { len: 8, own: 1, made: 1 },
    made2: { len: 8, own: 1, made: 2 },
    made3: { len: 8, own: 1, made: 3 },
    made4: { len: 8, own: 1, made: 4 },
    knock: { len: 4, via: 'knock', own: 1 }, dance: { len: 4, via: 'yay', own: 1 }, crush: { len: 4, via: 'swoon', own: 1 }, walk: { len: 4, own: 1, say: ['ok bye', 'going walking'] }, core: { len: 3.6, own: 1, say: ['all the amps', 'easy money'] }, diva: { len: 4, via: 'era', own: 1 },
    retire: { len: 4, via: 'cry', own: 1 }, lovework: { len: 4, via: 'love', own: 1 }, workday: { len: 4, via: 'desk', own: 1 }, quit: { len: 4, via: 'five', own: 1, then: 'dance' }, scaries: { len: 4, via: 'sunday', own: 1 }, nap: { len: 7, via: 'sleep', own: 1 }, hang: { len: 4, via: 'hang', own: 1, say: ['hang in', 'there!'] }, swear: { len: 4, via: 'curse', own: 1, lines: 'curse' }
  };
  const CUPS = [['COFFEE', 'finally!'], ['another', 'one!'], ['cup', 'number 3'], ['too much', 'CAFFEINE!']];
  const OWN = Object.keys(ACT).filter(k => ACT[k].own);
  function playSet(a, t, hold) { P.act = a; P.at = t; P.hold = !!hold; const l = ACT[a].lines; if (l) ACT[a].say = LINES[l][Math.floor(Math.random() * LINES[l].length)]; if (a === 'idle') { P.bored = 5 + Math.random() * 5; P.hello = Math.floor(Math.random() * HELLO.length); } }
  function playTick(t) {
    const A = ACT[P.act]; if (t - P.at >= A.len && !P.hold) playSet(A.then || 'idle', t);
    if (P.act === 'idle' && !P.down && t - P.at > P.bored) { let a; do a = OWN[Math.floor(Math.random() * OWN.length)]; while (a === P.last); P.last = a; playSet(a, t); }
    return ACT[P.act];
  }
  function playTouch(kind, x, y, t) { // the same three things the real touch screen tells her: down, move, up
    if (kind === 'down') { P.down = 1; P.x0 = P.fx = x; P.y0 = P.fy = y; P.t0 = t; P.rub = 0; P.path = 0; P.dir = 0; P.done = 0; P.mug = Math.hypot(x - 196, y - 268) < 42 && P.act === 'idle' ? [x, y] : null; return; }
    if (!P.down) return; const busy = ['yell', 'spin', 'dizzy', 'coffee'].includes(P.act), onHead = y > 86 && y < 176 && Math.abs(x - 116) < 62;
    if (kind === 'move') { const dx = x - P.fx, d = Math.sign(dx); P.path += Math.hypot(dx, y - P.fy); if (Math.abs(dx) > 1 && d !== P.dir) { P.dir = d; P.rub++; } P.fx = x; P.fy = y; if (P.mug) { P.mug = [x, y]; return; } if (!P.done && !busy && onHead && P.rub > 2 && P.path > 70) { P.done = 1; playSet('pet', t); } return; }
    P.down = 0; const dx = x - P.x0, dy = y - P.y0, quick = t - P.t0;
    if (P.mug) { const tap = Math.hypot(dx, dy) < 12, near = Math.abs(x - 118) < 62 && y > 86 && y < 262; P.mug = null; if (tap || near) { P.cups = t >= P.cupAt && t - P.cupAt < 30 ? Math.min(4, P.cups + 1) : 1; P.cupAt = t; playSet('coffee', t); } return; }
    if (P.done || busy) return; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) && quick < .6) return playSet('spin', t);
    if (ACT[P.act].own) return playSet('hey', t); if (P.act === 'idle' && Math.hypot(x - 34, y - 288) < 34 && Math.hypot(dx, dy) < 24) return playSet(['retire', 'lovework', 'swear', 'workday', 'quit'][P.job++ % 5], t); if (Math.hypot(dx, dy) > 24) return;
    if (onHead && quick > .6) return playSet('pet', t);
    if (onHead) { P.pokes = t - P.pokeAt < 3 ? P.pokes + 1 : 1; P.pokeAt = t; if (P.pokes > 2) { P.pokes = 0; return playSet('yell', t); } return playSet('poke', t); }
    if (Math.abs(x - 118) < 60 && y >= 262) { P.shoe = (P.shoe + 1) % SHOES.length; return playSet('shoes', t); }
    if (Math.abs(x - 118) < 60 && y >= 176) playSet('tickle', t);
  }
  function nameTag() { // her name, always at the top of the home screen; the middle of it is at 0,0
    const L = [...'Sammy']; g.save(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = "84px 'Gochi Hand', cursive"; const W = L.map(c => g.measureText(c).width), w = W.reduce((a, b) => a + b), z = 122 / w;
    for (const [d, l, f] of [[3, 17, '#5a1236'], [0, 14, '#ffffff'], [0, 0, '#ff5fa8']]) { let x = -61; L.forEach((c, i) => { g.save(); g.translate(x + W[i] * z / 2, i % 2 ? 1.5 : -1.5); g.rotate(.06 * (i % 2 ? 1 : -1)); g.scale(z, z); if (l) { g.strokeStyle = f; g.lineWidth = l; g.strokeText(c, -W[i] / 2 + d * .7, d); } else { g.fillStyle = f; g.fillText(c, -W[i] / 2, 0); } g.restore(); x += W[i] * z; }); }
    g.restore();
  }
  function rowSay(say, at) { // what she says, in one small row under her name
    g.save(); g.font = "20px 'Gochi Hand', cursive"; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = say.map(s => g.measureText(s).width), z0 = Math.min(1, 216 / (w[0] + w[1] + 12)); let x = 120 - (w[0] + w[1] + 12) * z0 / 2;
    say.forEach((s, i) => { const q = Math.max(0, Math.min(1, (at - .1 - i * .35) / .22)), k = z0 * (q + .35 * Math.sin(q * Math.PI)); if (q) { g.save(); g.translate(x + w[i] * z0 / 2, 57); g.scale(k, k); for (const [d, l, f] of [[1.6, 6, '#5a1236'], [0, 5, '#ffffff']]) { g.strokeStyle = f; g.lineWidth = l; g.strokeText(s, d, d); } g.fillStyle = i ? '#e0247f' : '#ff5fa8'; g.fillText(s, 0, 0); g.restore(); } x += (w[i] + 12) * z0; }); g.restore();
  }
  // ---- random dancing: every couple of beats a new move, outfit and colour, under a disco ball ----
  const D = { at: 0, turn: -1, move: 0, fit: 'swoon', hue: 0, sp: 0 }, HUES = [['#ff5fab', '#ff8dc4'], ['#7a4dd0', '#9a7be0'], ['#2cafd8', '#52d5f0'], ['#ff9a20', '#ffc95c'], ['#4ab070', '#74d284']], LOOKS = ['swoon', 'park', 'stroll', 'stroll2', 'jet3', 'party2', 'monday'];
  const one = L => L[Math.floor(Math.random() * L.length)];
  function mirrorBall(x, y, r, t) {
    g.save(); g.lineWidth = 1.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y - r); g.stroke(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#6b7086'; g.fill(); g.clip();
    const N = 9, C = 22; for (let i = 0; i < N; i++) { const a = (i / N - .5) * Math.PI, b = ((i + 1) / N - .5) * Math.PI, y0 = y + r * Math.sin(a) + .5, y1 = y + r * Math.sin(b) - .5; for (let j = 0; j < C; j++) { const u = (j / C * Math.PI * 2 + t * 1.6) % (Math.PI * 2) - Math.PI, v = u + Math.PI * 2 / C; if (u < -Math.PI / 2 || v > Math.PI / 2) continue; const w = Math.cos((a + b) / 2), h = Math.abs(hash(i * 31 + j * 7)) % 1, l = 62 + 26 * Math.cos(u + .5) * w + 12 * h; g.fillStyle = `hsl(${h < .2 ? 325 : h < .4 ? 200 : 225} ${h < .4 ? 80 : 18}% ${Math.min(97, l)}%)`; g.fillRect(x + r * w * Math.sin(u) + .4, y0, Math.max(.4, r * w * (Math.sin(v) - Math.sin(u)) - .8), y1 - y0); } }
    g.restore(); g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
    for (let i = 0; i < 2; i++) { const e = 9 * Math.sin(((t * .9 + i / 2) % 1) * Math.PI), X = x + (i ? 9 : -11), Y = y + (i ? 10 : -9); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X - e, Y); g.lineTo(X + e, Y); g.moveTo(X, Y - e); g.lineTo(X, Y + e); g.stroke(); }
  }
  function disco(q, t) {
    const LEN = { point: 2.13, robot: 2.13, moon: 2.67 }; if (q < D.at || D.turn < 0 || q - D.at >= (LEN[D.move] || 1.07)) { if (q < D.at) D.turn = -1; D.at = q; D.turn++; if (D.turn % 2) D.move = ['point', 'robot', 'moon'][D.sp++ % 3]; else { const m = D.move, f = D.fit; do D.move = one(['sway', 'hop', 'slide', 'spin', 'sides']); while (D.move === m); do D.fit = one(LOOKS); while (D.fit === f); } D.hue = (D.hue + 1 + Math.floor(Math.random() * 4)) % 5; }
    const u = q - D.at, w = u / 1.067 * Math.PI * 2, hop = Math.abs(Math.sin(u / .533 * Math.PI)), [a, b] = HUES[D.hue], m = D.move, fit = D.fit, S = Math.sin;
    g.fillStyle = a; g.fillRect(0, 0, 240, 320); g.fillStyle = b; for (let i = 0; i < 8; i++) { const z = t * .7 + i * Math.PI / 4; g.beginPath(); g.moveTo(120, 190); g.arc(120, 190, 260, z, z + Math.PI / 8); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.38)'; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse((i * 67.3 + t * 39) % 280 - 20, 84 + i * 53.9 % 226 + 8 * S(i + t), 5 + i % 3 * 2, 4 + i % 3 * 1.6, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 24; i++) { g.save(); g.translate(i * 97.3 % 236 + 2 + 6 * S(t * 3 + i), (i * 61.8 + t * (45 + i % 3 * 15)) % 340 - 10); g.rotate(t * 4.5 + i); g.fillStyle = ['#fff', '#ffcc2e', '#ff5fab', '#3aa6e0', '#7a4dd0'][i % 5]; g.fillRect(-4, -1.5, 8, 3); g.restore(); }
    mirrorBall(205, 106, 27, t);
    let x = 120, y = 308, sx = 1, r = 0, p = { stand: 'dance', fit, eye: 'happy', mouth: 'laugh' }, at = q;
    if (m === 'sway') r = .1 * S(w * 2);
    if (m === 'hop') { p.stand = 'jump'; sx = u > .533 ? -1 : 1; y -= 14 * hop; }
    if (m === 'slide') { x += 34 * S(w); y -= 7 * hop; r = .05 * Math.cos(w); }
    if (m === 'spin') { const c = Math.cos(w * 2); sx = (c < 0 ? -1 : 1) * Math.max(.14, Math.abs(c)); p.stand = 'swoon'; at = 1.4; }
    if (m === 'sides') { sx = Math.floor(u / .267) % 2 ? -1 : 1; r = .06; y -= 6 * Math.abs(S(u / .267 * Math.PI)); }
    if (m === 'point') { const v = u % 1.067, e = 1 - ez(v, .27, .45) + ez(v, .8, 1.0); sx = u > 1.067 ? -1 : 1; y -= 4 * hop; p = { stand: 'disco', e, fit: 'disco', eye: e > .5 ? 'wink' : 'happy', mouth: 'laugh', tilt: .05 - .1 * e }; }
    if (m === 'robot') { const v = Math.floor(u * 15) / 15 % 1.067, e = ez(v, .27, .5) - ez(v, .8, 1.02), side = Math.floor(u / .533) % 2 ? 1 : -1; sx = u > 1.067 ? -1 : 1; x += 7 * side; r = .02 * side; p = { stand: 'robot', e, fit: 'monday', eye: 'open', mouth: 'flat' }; }
    if (m === 'moon') { x += -62 + 124 * u / 2.67; r = -.03; p = { stand: 'walk', tread: 1, fit: 'stroll', eye: 'happy', mouth: 'grin' }; }
    g.fillStyle = 'rgba(20,10,10,.3)'; g.beginPath(); g.ellipse(x, 309, 44, 5, 0, 0, 7); g.fill(); g.save(); g.translate(x, y); g.scale(sx, 1); who(p, at, 0, 0, .97, [0, 0], 0, r); g.restore();
  }
  function playScene(t, blink) {
    const a = P.act, q = t - P.at, old = pick, fit = 'swoon'; wallpaper(t * .4); pick = SHOES[P.shoe];
    const eyes2 = P.down ? [Math.max(-.8, Math.min(.8, (P.fx - 112) / 70)), Math.max(-.8, Math.min(.8, (P.fy - 140) / 90))] : [.7 * Math.sin(t * .9), .15 * Math.sin(t * 1.7)];
    if (a === 'idle' || a === 'hey') { const want = P.mug, hii = a === 'idle' && P.hello < 1 && q > .5 && q < 4.8 && !P.down; who({ stand: a === 'hey' || hii ? 'wave' : 'chill', fit, eye: want ? 'wide' : 'open', mouth: want ? 'laugh' : a === 'hey' || hii ? 'laugh' : 'smirk', tilt: want ? .06 * Math.sign(want[0] - 118) : .03 * Math.sin(t * 1.3) }, t, 118, 308, 1, eyes2, blink); }
    if (a === 'tickle') who({ stand: 'giggle', fit, eye: 'happy', mouth: 'laugh', joy: 1, tilt: .1 * Math.sin(t * 24) }, q, 118 + 2.2 * Math.sin(t * 46), 308, 1);
    if (a === 'poke') who({ stand: 'chill', fit, eye: 'open', lids: 2, mouth: 'flat', tilt: -.07 * ez(q, 0, .15) }, q, 118 + 7 * Math.exp(-q * 9), 308, 1, [q % 1.9 < 1.2 ? -.1 : .75, 0]);
    if (a === 'pet') { who({ stand: 'swoon', fit, eye: 'hearts', hp: .75 + q, mouth: 'grin', tilt: .09 * Math.sin(t * 3) }, .1, 118, 308, 1); for (let i = 0; i < 7; i++) { const u = (q / 1.6 + i * .19) % 1, r = 9 * Math.sin(u * Math.PI); if (r > 1) { heart([34, 200, 60, 214, 22, 186, 118][i] + 6 * Math.sin(u * 7 + i), 190 - 110 * u, r, i % 2 ? '#ff8cc4' : '#ff2f62'); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke(); } } }
    if (a === 'shoes') { who({ stand: 'jump', fit, eye: 'happy', mouth: 'laugh' }, q, 118, 308, 1); for (let i = 0; i < 8; i++) { const u = Math.min(1, q / .9), r = 9 * (1 - u); if (r > .5) star(118 + Math.cos(i * .785) * 66 * u, 292 + Math.sin(i * .785) * 34 * u - 8, r, i % 2 ? '#ffd34d' : '#ff5fa8', q * 5, 1.4); } }
    if (a === 'spin') { const c = Math.cos(q / 1.1 * Math.PI * 8); g.save(); g.translate(118, 0); g.scale(Math.sign(c || 1) * Math.max(.14, Math.abs(c)), 1); who({ stand: 'swoon', fit, eye: 'wide', mouth: 'wail' }, 1.4, 0, 308, 1); g.restore(); for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(118, 120 + i * 32, 62, 9, 0, q * 14 + i, q * 14 + i + 1.8); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); } }
    if (a === 'dizzy') { who({ stand: 'chill', fit, eye: 'open', lids: 2, mouth: 'woozy', tilt: .09 * Math.sin(q * 5) }, t, 118 + 4 * Math.sin(q * 3), 308, 1, [.62 * Math.cos(q * 6), .5 * Math.sin(q * 6)]); for (let i = 0; i < 5; i++) { const u = q * 3.4 + i * 1.257; star(118 + 62 * Math.cos(u), 92 + 13 * Math.sin(u), 7 + 2 * Math.sin(u), i % 2 ? '#ffd34d' : '#ff8cc4', u, 1.5); } }
    pick = old; if (ACT[a].made !== undefined) { const r = SCENES[ACT[a].made]; madeBack(r); madeFront(r, q % 4); return; }
    if (a === 'disco') { disco(q, t); sticker(ACT.disco.say, q % 10, null, {}); return; }
    if (a === 'coffee') { pick = SHOES[P.shoe]; SCENE.coffee(q + .7, t, fit, Math.max(1, P.cups)); pick = old; }
    if (a === 'walk') SCENE.walk(q, t); if (a === 'core') SCENE.core(q, t);
    if (a === 'idle') { const [x, y] = P.mug || [191, 268 + 2 * Math.sin(t * 3)]; g.save(); g.translate(x, y); g.scale(.255, .255); mug(0, 0, t); g.restore(); g.save(); g.translate(36, 290 + 1.5 * Math.sin(t * 3 + 2)); g.scale(.088, .088); g.translate(-645, -1130); laptop(); g.restore(); const two = P.hello < 1 && q > 2.7; if (q > .6 && q < (P.hello < 1 ? 4.8 : 4) && !P.down) rowSay(two ? ['miss', 'me?'] : HELLO[P.hello], q - (two ? 2.7 : .6)); }
    if (!ACT[a].own) { g.save(); g.translate(120, 24 + Math.sin(t * 2.4)); nameTag(); g.restore(); }
    const A = ACT[a]; if (A.say) (A.own ? sticker : rowSay)(a === 'coffee' ? CUPS[Math.max(1, P.cups) - 1] : A.say, q, null, {});
  }
  const SCENES = [{"name":"salad in paris","say":["salad in","PARIS"],"bg":{"top":"#8fc7ff","bottom":"#ffd9ec","floor":"#9ccf8a","y":268},"pose":"hold","eye":"hearts","mouth":"laugh","x":14,"size":0.92,"outfit":{"base":"swoon","top":"#ffffff","skirt":"#2b2230","art":"heart","shoes":"heel"},"held":[{"at":[0,-14],"move":"none","shapes":[{"o":[-17,-27,9,7],"f":"#5fb548"},{"o":[17,-27,9,7],"f":"#5fb548"},{"o":[-8,-34,9,7],"f":"#8ed063"},{"o":[9,-35,9,7],"f":"#4a9d43"},{"o":[0,-28,9,7],"f":"#a9dc72"},{"o":[-13,-31,5,5],"f":"#e8344e","w":1.5},{"o":[13,-29,5,5],"f":"#e8344e","w":1.5},{"o":[2,-37,6,5],"f":"#dff3bd","k":"#4f9a45","w":2},{"d":"M-28,-24 L28,-24 C26,-4 14,2 0,2 C-14,2 -26,-4 -28,-24 Z","f":"#ff8cc4"},{"d":"M-20,-15 C-10,-11 10,-11 20,-15","f":"none","k":"#ffffff","w":2}]}],"hat":[],"behind":[{"at":[50,200],"move":"none","shapes":[{"d":"M46,90 L54,90 L60,170 L76,268 L62,268 C60,240 40,240 38,268 L24,268 L40,170 Z","f":"#8a7a9a"},{"r":[34,168,32,6,2],"f":"#8a7a9a"},{"r":[28,214,44,7,2],"f":"#8a7a9a"}]},{"at":[190,100],"move":"left","shapes":[{"d":"M170,104 C170,90 190,88 194,98 C204,90 218,98 214,108 L172,110 Z","f":"#ffffff"}]}],"front":[],"fx":"hearts"},{"name":"spain","say":["hola from","MADRID"],"bg":"madrid","pose":"hold","eye":"happy","mouth":"laugh","x":-14,"size":0.92,"outfit":{"base":"swoon","top":"#ffffff","skirt":"#e8344e","art":"heart","shoes":"sunset"},"held":[{"at":[0,-4],"move":"sway","shapes":[{"d":"M0,-4 L-25.2,-36.3 Q-23.1,-44.9 -14.6,-42.3 Z","f":"#e8344e","w":1.6},{"d":"M0,-4 L-14.6,-42.3 Q-10.0,-49.9 -2.7,-44.9 Z","f":"#ff6f7f","w":1.6},{"d":"M0,-4 L-2.7,-44.9 Q4.0,-50.8 9.5,-43.9 Z","f":"#e8344e","w":1.6},{"d":"M0,-4 L9.5,-43.9 Q17.6,-47.6 20.9,-39.3 Z","f":"#ff6f7f","w":1.6},{"d":"M0,-4 L20.9,-39.3 Q29.7,-40.5 30.3,-31.6 Z","f":"#e8344e","w":1.6},{"d":"M0,-4 L30.3,-31.6 Q39.1,-30.1 37.1,-21.4 Z","f":"#ff6f7f","w":1.6},{"d":"M0,-4 L37.1,-21.4 Q45.0,-17.4 40.6,-9.7 Z","f":"#e8344e","w":1.6},{"o":[-15.2,-31.0,2.4,2.4],"f":"#ffffff","w":0},{"o":[-6.6,-34.3,2.4,2.4],"f":"#ffffff","w":0},{"o":[2.6,-34.9,2.4,2.4],"f":"#ffffff","w":0},{"o":[11.6,-32.7,2.4,2.4],"f":"#ffffff","w":0},{"o":[19.6,-28.0,2.4,2.4],"f":"#ffffff","w":0},{"o":[25.8,-21.2,2.4,2.4],"f":"#ffffff","w":0},{"o":[29.7,-12.8,2.4,2.4],"f":"#ffffff","w":0},{"o":[0,-4,4,4],"f":"#ffd34d","w":1.5}]}],"hat":[{"at":[28,3],"move":"none","shapes":[{"o":[22,2,8,8],"f":"#e8344e","w":1.8},{"o":[33,2,8,8],"f":"#e8344e","w":1.8},{"o":[27,-6,8,8],"f":"#e8344e","w":1.8},{"o":[24,10,8,8],"f":"#e8344e","w":1.8},{"o":[33,10,8,8],"f":"#e8344e","w":1.8},{"o":[28,3,5,5],"f":"#ff8c98","w":1.4},{"d":"M14,12 C6,10 4,18 12,20 C18,20 20,16 14,12 Z","f":"#4a9d43","w":1.5}]}],"behind":[],"front":[],"fx":"none"},{"name":"im dirty","say":["im dirty","HAHAHA"],"bg":{"top":"#ffd3e5","bottom":"#ffd3e5"},"pose":"wash","eye":"happy","mouth":"laugh","x":0,"size":1,"outfit":{"base":"robe"},"held":[],"hat":[{"at":[0,20],"move":"none","shapes":[{"o":[-37,30,8,7.6],"f":"#111111","w":0},{"o":[-31,25,8,7.6],"f":"#111111","w":0},{"o":[-24,21,8,7.6],"f":"#111111","w":0},{"o":[-16,18,8,7.6],"f":"#111111","w":0},{"o":[-7,17,8,7.6],"f":"#111111","w":0},{"o":[2,18,8,7.6],"f":"#111111","w":0},{"o":[11,20,8,7.6],"f":"#111111","w":0},{"o":[20,23,8,7.6],"f":"#111111","w":0},{"o":[29,26,8,7.6],"f":"#111111","w":0},{"o":[37,28,8,7.6],"f":"#111111","w":0},{"o":[-37,30,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[-31,25,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[-24,21,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[-16,18,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[-7,17,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[2,18,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[11,20,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[20,23,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[29,26,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[37,28,6.2,5.8],"f":"#ffb3d6","w":0},{"o":[-38.5,28,2,1.5],"f":"#ffe3f0","w":0},{"o":[-25.5,19,2,1.5],"f":"#ffe3f0","w":0},{"o":[-8.5,15,2,1.5],"f":"#ffe3f0","w":0},{"o":[9.5,18,2,1.5],"f":"#ffe3f0","w":0},{"o":[27.5,24,2,1.5],"f":"#ffe3f0","w":0},{"d":"M0,12 C-10,-4 -24,-6 -25,4 C-26,16 -12,20 0,14 Z","f":"#ff8cc4"},{"d":"M0,12 C10,-4 24,-6 25,4 C26,16 12,20 0,14 Z","f":"#ff8cc4"},{"d":"M-7,10 C-12,6 -16,5 -19,6","f":"none","w":1.5},{"d":"M7,10 C12,6 16,5 19,6","f":"none","w":1.5},{"o":[0,12,6,6.5],"f":"#ff5fa8"}]}],"behind":[{"at":[120,140],"move":"none","shapes":[{"d":"M0,20 L240,20","f":"none","k":"#ffffff","w":2},{"d":"M0,60 L240,60","f":"none","k":"#ffffff","w":2},{"d":"M0,100 L240,100","f":"none","k":"#ffffff","w":2},{"d":"M0,140 L240,140","f":"none","k":"#ffffff","w":2},{"d":"M0,180 L240,180","f":"none","k":"#ffffff","w":2},{"d":"M0,220 L240,220","f":"none","k":"#ffffff","w":2},{"d":"M0,260 L240,260","f":"none","k":"#ffffff","w":2},{"d":"M20,0 L20,280","f":"none","k":"#ffffff","w":2},{"d":"M60,0 L60,280","f":"none","k":"#ffffff","w":2},{"d":"M100,0 L100,280","f":"none","k":"#ffffff","w":2},{"d":"M140,0 L140,280","f":"none","k":"#ffffff","w":2},{"d":"M180,0 L180,280","f":"none","k":"#ffffff","w":2},{"d":"M220,0 L220,280","f":"none","k":"#ffffff","w":2}]},{"at":[120,160],"move":"none","shapes":[{"r":[18,56,204,214,26],"f":"#ff8cc4","w":2.4},{"r":[34,70,172,196,16],"f":"#d9f0fd"},{"d":"M44,150 L104,78 L126,78 L44,178 Z","f":"#ffffff","w":0,"a":0.7},{"d":"M44,196 L142,78 L150,78 L44,206 Z","f":"#ffffff","w":0,"a":0.6},{"o":[26,92,6,6],"f":"#fff3b0","w":1.8},{"o":[26,124,6,6],"f":"#fff3b0","w":1.8},{"o":[26,156,6,6],"f":"#fff3b0","w":1.8},{"o":[26,188,6,6],"f":"#fff3b0","w":1.8},{"o":[26,220,6,6],"f":"#fff3b0","w":1.8},{"o":[26,250,6,6],"f":"#fff3b0","w":1.8},{"o":[214,92,6,6],"f":"#fff3b0","w":1.8},{"o":[214,124,6,6],"f":"#fff3b0","w":1.8},{"o":[214,156,6,6],"f":"#fff3b0","w":1.8},{"o":[214,188,6,6],"f":"#fff3b0","w":1.8},{"o":[214,220,6,6],"f":"#fff3b0","w":1.8},{"o":[214,250,6,6],"f":"#fff3b0","w":1.8}]}],"front":[{"at":[120,280],"move":"none","shapes":[{"r":[-6,268,252,60,2],"f":"#ffffff"},{"r":[-6,292,252,40,0],"f":"#ff8cc4"},{"d":"M80,292 L80,320","f":"none","w":2},{"d":"M160,292 L160,320","f":"none","w":2},{"o":[70,305,3,3],"f":"#ffd34d","w":1.5},{"o":[170,305,3,3],"f":"#ffd34d","w":1.5},{"o":[120,274,62,8],"f":"#ffffff"},{"o":[120,275,52,5],"f":"#bfe6fb","w":1.5},{"r":[14,236,20,33,5],"f":"#b48cf0"},{"r":[18,227,12,10,3],"f":"#ffffff"},{"o":[24,253,5,5],"f":"#ffffff","w":0},{"r":[40,246,18,23,5],"f":"#ff8cc4"},{"r":[38,240,22,8,3],"f":"#ffd34d"},{"r":[196,238,24,31,4],"f":"#8fd0f5"},{"d":"M202,238 L198,214","f":"none","k":"#ff5fa8","w":5},{"d":"M212,238 L218,212","f":"none","k":"#7c4fd0","w":5}]}],"fx":"bubbles"},{"name":"hiking","say":["is this","THE TOP??"],"bg":{"top":"#4fb6f5","bottom":"#ffe9b8","floor":"#eeb06a","y":262},"pose":"walk","eye":"happy","mouth":"laugh","x":0,"size":0.88,"outfit":{"base":"stroll2","top":"#ffffff","art":"heart","shoes":"runner"},"held":[],"hat":[],"behind":[{"at":[212,94],"move":"pulse","shapes":[{"o":[212,94,13,13],"f":"#ffd34d"}]},{"at":[120,200],"move":"none","shapes":[{"d":"M-6,236 L-6,176 L30,172 L40,186 L84,184 L96,204 L150,206 L160,176 L176,160 L206,160 L216,178 L246,182 L246,236 Z","f":"#f2a58a","w":0}]},{"at":[120,200],"move":"none","shapes":[{"d":"M-6,262 L-6,150 L6,132 L16,136 L22,112 L44,110 L50,134 L62,142 L68,186 L86,214 L100,262 Z","f":"#d9623a"},{"d":"M-6,168 L64,168 L68,180 L-6,182 Z","f":"#f0905c","w":0},{"d":"M-6,206 L82,208 L90,220 L-6,220 Z","f":"#b94a2c","w":0},{"d":"M246,262 L246,142 L232,130 L222,118 L204,120 L198,148 L186,158 L182,196 L160,228 L148,262 Z","f":"#d9623a"},{"d":"M246,164 L186,164 L184,176 L246,178 Z","f":"#f0905c","w":0},{"d":"M246,206 L176,208 L166,220 L246,220 Z","f":"#b94a2c","w":0},{"d":"M104,262 C130,268 90,280 70,292 C50,304 40,314 30,326 L220,326 C206,304 160,292 146,280 C138,272 136,266 134,262 Z","f":"#ffe0ad","w":1.8},{"o":[92,262,11,7.699999999999999],"f":"#7fae52","w":1.8},{"o":[152,263,12,8.399999999999999],"f":"#6a9c46","w":1.8},{"o":[170,266,9,6.3],"f":"#8cbc5e","w":1.8}]},{"at":[30,270],"move":"none","shapes":[{"d":"M9.899999999999999,247.9 L9.899999999999999,261.2 Q9.899999999999999,268.8 20.3,268.8","f":"none","k":"#111111","w":9.5},{"d":"M9.899999999999999,247.9 L9.899999999999999,261.2 Q9.899999999999999,268.8 20.3,268.8","f":"none","k":"#4a9d5a","w":6.1},{"d":"M42.1,234.6 L42.1,249.8 Q42.1,257.4 31.7,257.4","f":"none","k":"#111111","w":9.5},{"d":"M42.1,234.6 L42.1,249.8 Q42.1,257.4 31.7,257.4","f":"none","k":"#4a9d5a","w":6.1},{"r":[18.4,217.5,15.2,68.4,7.6],"f":"#4a9d5a"},{"d":"M24.1,227.0 L24.1,276.4","f":"none","k":"#2f7a40","w":1.5},{"o":[26,217.5,4.8,3.8],"f":"#ff5fa8","w":1.5}]},{"at":[200,250],"move":"none","shapes":[{"r":[197,238,6,44,1],"f":"#9a6a3c"},{"d":"M178,226 L212,226 L224,236 L212,246 L178,246 Z","f":"#c9905a"},{"t":"top","x":198,"y":236.5,"s":15,"f":"#ffffff","w":0}]}],"front":[{"at":[222,318],"move":"none","shapes":[{"d":"M213.5,302.4 L213.5,311.1 Q213.5,316.1 220.3,316.1","f":"none","k":"#111111","w":6.6},{"d":"M213.5,302.4 L213.5,311.1 Q213.5,316.1 220.3,316.1","f":"none","k":"#4a9d5a","w":3.2},{"d":"M234.5,293.8 L234.5,303.7 Q234.5,308.6 227.7,308.6","f":"none","k":"#111111","w":6.6},{"d":"M234.5,293.8 L234.5,303.7 Q234.5,308.6 227.7,308.6","f":"none","k":"#4a9d5a","w":3.2},{"r":[219.0,282.6,9.9,44.6,5.0],"f":"#4a9d5a"},{"d":"M222.8,288.8 L222.8,321.0","f":"none","k":"#2f7a40","w":1.5},{"o":[224,282.6,3.1,2.5],"f":"#ff5fa8","w":1.5}]}],"fx":"none","shades":1},{"name":"sunday solidcore","say":["its sunday","STILL GOING"],"bg":"studio","pose":"hold","eye":"happy","mouth":"laugh","x":0,"size":0.84,"outfit":{"base":"core"},"held":[{"at":[0,-20],"move":"shake","shapes":[{"d":"M-13,-8 L-19,2","f":"none","w":4},{"d":"M13,-8 L19,2","f":"none","w":4},{"o":[-15,-47,9,7],"f":"#ffd34d"},{"o":[15,-47,9,7],"f":"#ffd34d"},{"o":[0,-27,23,23],"f":"#ff5fa8"},{"o":[0,-27,17.5,17.5],"f":"#ffffff","w":1.5},{"t":"8:30","x":0,"y":-26,"s":17,"f":"#111111","w":0}]}],"hat":[],"behind":[],"front":[],"fx":"sparkles"}].map(r => clean(r));
  function make() {
    const st = { font: 0, mood: 'side', since: 0, left: 1500, run: false, now: new Date(), todo: [{ t: '[solidcore]', done: true }, { t: 'walk outside', done: false }, { t: 'eat salad', done: false }, { t: 'listen to taylor swift', done: false }, { t: 'listen to don toliver', done: false }] };
    const cur = { look: [0, 0], tilt: 0, dx: 0, say: 0, pop: -9, was: '' }; let last = 0;
    let cried = false, pokes = [];
    const api = {
      st, moods: M, clocks: CLOCKS,
      set(m, t) { if (m === 'cry') { cried = !cried; if (!cried) m = 'meet'; } const c = M[m].chat; if (c) { const p = c === 'hang' && atWork(st.now) ? [...LINES.hang, ...LINES.work] : LINES[c]; let l; do l = p[Math.floor(Math.random() * p.length)]; while (l === st.line); st.line = l; } st.mood = m; st.since = t ?? last; },
      snap() { api._k = 1; },
      touch(kind, x, y, t) { playTouch(kind, x, y, t ?? last); }, act(a, hold, t) { st.mood = 'play'; playSet(a, t ?? last, hold); }, shoe() { P.shoe = (P.shoe + 1) % SHOES.length; }, cup() { P.cups = Math.min(4, P.cups + 1); }, get acting() { return P.act; },
      draw(ctx, t, scale = 1) {
        clock = t; g = ctx; const dt = Math.min(.1, Math.max(0, t - last)); last = t; let m = M[st.mood]; if (m.play) { const A = playTick(t); st.since = P.at; if (A.via) m = { ...M[A.via], tag: 0, chat: 0, ...(A.say ? { say: A.say } : {}) }; } if (m.act) m = { ...m, ...m.act((t - st.since) % 4, t - st.since) }; const snap = api._k;
        const k = snap || 1 - Math.exp(-dt * 11), to = (a, b) => a + (b - a) * k; api._k = 0;
        if (cur.was !== st.mood) { cur.was = st.mood; cur.pop = snap ? -9 : t; }
        // eyes wander a little while sitting
        const lk = st.mood === 'side' && t % 8 > 5.6 ? [-.9, -.1] : m.look;
        cur.look = cur.look.map((v, i) => to(v, lk[i])); cur.tilt = to(cur.tilt, m.tilt); cur.dx = to(cur.dx, m.say ? 1 : 0); cur.say = to(cur.say, m.say ? 1 : 0);
        if (st.run) { st.left = Math.max(0, st.left - dt); if (!st.left) st.run = false; }
        F = FITS[m.fit || 'day'];
        const page = ctx, W = Math.ceil(240 * scale), H = Math.ceil(320 * scale), beat = Math.sin(t * 6), blink = t % 3.6 > 3.45;
        g.save(); g.scale(scale, scale); g.lineCap = g.lineJoin = 'round'; g.fillStyle = m.sky; if (api.bare) g.clearRect(0, 0, 240, 320); else { g.fillRect(0, 0, 240, 320); if (m.bg) backdrop(m, t, t - st.since); else bigClock(st.now, st.font, m.sky); }
        if (m.stars) [[24, 178, 13, GOLD], [30, 132, 10, '#ff8cc4'], [216, 134, 13, GOLD], [218, 178, 11, '#ff8cc4'], [222, 222, 9, GOLD]].forEach(([x, y, r, c], i) => star(x, y + 2 * Math.sin(t * 5 + i), r, c, Math.sin(t * 3 + i) * .25));
        if (m.zzz) for (const [x, y] of [[176, 132], [222, 210], [196, 186]]) star(x, y, 6, '#f0d27a', x);
        g.restore();
        const layer = api.layer || (api.layer = document.createElement('canvas'));
        for (const c of [layer]) { if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } else { const x = c.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); } }
        const yap = st.mood === 'chat' && t % 4 < 2.4 && t % .4 < .2 ? { ...m, mouth: 'laugh' } : m;
        g = layer.getContext('2d'); g.save(); g.scale(scale, scale); g.lineCap = g.lineJoin = 'round';
        const at = t - st.since, p = m.come && at >= 4 && !api.bare ? 3.99 : at % 4; // knocking and walking up run on their own 4 second clock
        if (st.mood === 'five' && at >= 4 && !api.bare) { st.mood = 'yay'; st.since += 4; } // laptop gone, now dance
        if (m.come && at >= 4 && !api.bare) { st.mood = 'knock'; st.since += 4; }
        if (m.come && p < NEAR) { // she walks up from far away: same speed all the way, so she grows faster as she gets close
          const q = p / NEAR, S = 1 / (1 / .34 + (1 / 1.55 - 1 / .34) * q), n = (S - .34) / 1.21; g.translate(120 - 15.3 * n, 204 + (92 + .186 * FLOOR - 204) * n); g.scale(S, S); standing(m, p, [0, .1 * (1 - n)], blink, 0); g.restore();
        } else if (m.knock || m.come) {
          const h = m.come ? 0 : hit(at), talk = m.knock && (p < 1.5 || (p > 2 && p < 3.5)), ease = (a, b) => { const v = Math.max(0, Math.min(1, (p - a) / (b - a))); return v * v * (3 - 2 * v); };
          const peek = m.come ? -ease(2.85, 3) + 2 * ease(3.3, 3.45) - ease(3.72, 3.85) : 0, look = m.come ? [.12 * (1 - Math.abs(peek)) + .8 * peek, .1] : talk ? [.12, .1] : [-.75, .1], turn = m.come ? .045 * peek : (talk ? -.02 : .035) + .02 * h;
          g.save(); g.translate(120, 320); g.scale(1 + .012 * h, 1 + .012 * h); g.translate(-120, -320); g.translate(8 + 5 * peek, 92); g.scale(.186, .186);
          const lean = f => { g.save(); g.translate(500, 790); g.rotate(turn); g.translate(-500, -790); f(); g.restore(); };
          lean(hairBack); torso(); lean(() => head({ ...m, mouth: talk ? 'laugh' : m.come ? 'tiny' : 'smirk' }, look, blink, t)); g.restore();
          palm(38, 262 + (m.come ? 110 * (1 - ease(2.75, 3)) : 0)); knuckles(186, 240 + (m.come ? 110 * (1 - ease(3.6, 3.95)) : 0), h, m.come ? 1.6 : at); g.restore();
        } else if (m.play) { playScene(t, blink); g.restore(); } else if (m.path) { SCENE.walk(t - st.since, t); g.restore(); } else if (m.story) { story(at, t); g.restore(); } else if (m.yell) { yell(m, api.bare ? t % 4 : p, t, blink); g.restore(); } else if (m.stand) { g.translate(120 + (m.ox || 0), m.bracelet ? 294 : m.surf ? 270 + 5 * Math.sin(t * Math.PI / 2) : 308); if (m.surf) g.rotate(.075 * Math.sin(t * Math.PI + .5)); standing(m, t, cur.look, blink, cur.tilt); g.restore(); } else {
        const pop = 1 - .1 * Math.exp(-(t - cur.pop) * 9) * Math.cos((t - cur.pop) * 16), z = m.dance ? .134 : .145;
        g.translate(120 + (m.shake ? Math.sin(t * 22) * 1.2 : 0), 314); g.scale(z * (2 - pop), z * pop); g.translate(m.dance ? -700 : -787, -1550);
        const lf = t % 4, eo = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, up = m.lift ? eo((lf - 1.33) / .3) - eo((lf - 3.36) / .3) : 0, bob = up * Math.sin(t * Math.PI * 7.5 + 1), sway = up * Math.sin(t * Math.PI * 7.5), rock = m.lift ? .075 * (1 - up) * Math.sin(t * Math.PI * 3) + .022 * sway : m.roll ? (m.roll > 1 ? .1 : .04) * Math.sin(t * Math.PI * (m.roll > 1 ? 2 : 4)) : m.hum ? .012 * Math.sin(t * Math.PI * 7.5) : 0; // rocks back and forth, loses it and shakes the laptop over her head, then back to rocking
        const hop = m.cheer ? -Math.abs(Math.sin(t * Math.PI * 2)) * 70 : m.dance ? -Math.abs(beat) * 50 : m.shake ? -Math.abs(Math.sin(t * 9)) * 16 : 0, br = Math.sin(t * 2) * 3;
        g.translate(640, 1540 + hop); g.rotate(m.dance ? beat * .025 : rock); g.translate(-640, -1540);
        const tilt = cur.tilt + Math.sin(t * 1.4) * .006 + (m.dance ? beat * .03 : 0), top = f => { g.save(); g.translate(500, 790 + br); g.rotate(tilt); g.translate(-500, -790); f(); g.restore(); };
        const L = m.L && [...m.L], R = m.R && [...m.R];
        const lx = -120 * up + 60 * sway, ly = -1190 * up - 50 * bob, mix = (a, b) => a + (b - a) * up;
        if (m.lift) { L[0] = mix(300, 20); L[1] = mix(1075, 660); L[2] = mix(420, 230 + 60 * sway); L[3] = mix(1215, 170 - 50 * bob); R[0] = mix(985, 960); R[1] = mix(1010, 600); R[2] = mix(900, 820 + 60 * sway); R[3] = mix(1200, 170 - 50 * bob); }
        if (m.wave) { R[2] += Math.sin(t * 8) * 40; R[5] = Math.sin(t * 8) * .22; } if (m.dance) { L[3] += beat * 50; R[3] -= beat * 50; }
        top(hairBack); legs(); if (R && !m.can && !m.over) raised(R, 1); if (L && !m.over) raised(L, -1); torso(); if (!R && !m.sign) armKnee();
        if (F.boa) boa(m.dance ? beat : Math.sin(t * 2) * .3);
        const p4 = t % 4, roll = m.lids && p4 > 1.3 && p4 < 2.9 ? Math.PI * (p4 - 1.3) / 1.6 : 0; // eyes go up and over, from one side to the other and back
        top(() => head(yap, roll ? [.75 * Math.cos(roll * 2), -.85 * Math.sin(roll)] : cur.look, blink && !m.lids, t));
        if (m.over) top(() => { raised(L, -1); raised(R, 1); });
        if (m.toss) { const q = m.toss; g.save(); g.translate(645 + 1300 * q, 1110 - 1900 * q + 1500 * q * q); g.rotate(7 * q); g.translate(-645, -1110); laptop(); g.restore(); }
        if (m.sign) { g.save(); g.translate(lx, ly); if (up) { g.translate(645, 1326); g.rotate(.13 * bob); g.translate(-645, -1326); } sign(m.sign, st); g.restore(); } else { if (!L) { g.save(); g.translate(0, br); armChin(); g.restore(); } if (m.can) { raised(R, 1); can(R[2] - 40, R[3] - 20); } }
        g.restore();
        }
        g = page; g.save(); g.scale(scale, scale); g.lineCap = g.lineJoin = 'round'; g.drawImage(layer, 0, 0, 240, 320); if (m.bracelet) bracelet(t); if (m.orbit) orbit(t, 1); if (m.surf) spray(t); if (m.yell) blast(p, t);
        if (m.hearts && p > .8) for (let i = 0; i < 9; i++) { const q = (p / 2 + i * .23) % 1, x = [30, 206, 58, 222, 16, 188, 40, 212, 74][i] + 7 * Math.sin(q * 7 + i), y = 262 - 158 * q, r = (5 + 6 * Math.abs(hash(i + 3))) * Math.min(1, 5 * q, 3 * (1 - q), 4 * (p - .8), 4 * (4 - p)); if (r > .6) { g.save(); g.translate(x, y); g.rotate(.25 * Math.sin(q * 6 + i)); heart(0, 0, r, ['#ff2f62', '#ff8cc4', '#ffffff'][i % 3]); g.strokeStyle = INK; g.lineWidth = 1.7; g.stroke(); g.restore(); } }
        if (m.party) { const p = (t - st.since) % 4; for (let i = 0; i < 26; i++) { const q = (p / 1.6 + i * .37) % 1, x = (i * 53) % 236 + 4, y = 118 + q * 190; if (p < 1 + q * .6) continue; g.save(); g.globalAlpha = Math.min(1, 4 * q, 4 * (1 - q), 4 * (4 - p)); g.translate(x, y); g.rotate(q * 6 + i); g.fillStyle = ['#ff5fa8', '#ffffff', '#7c4fd0', '#3fa7e0'][i % 4]; g.fillRect(-4, -2.5, 8, 5); g.restore(); } }
        if (m.notes) for (let i = 0; i < 4; i++) { const q = (t / 2 + i / 4) % 1, x = [26, 214, 44, 200][i] + 6 * Math.sin(q * 6), y = 270 - 130 * q; g.save(); g.globalAlpha = Math.min(1, 4 * q, 4 * (1 - q)); g.translate(x, y); g.rotate(.2 * Math.sin(q * 6)); g.strokeStyle = g.fillStyle = ['#ff5fa8', '#7c4fd0', '#3fa7e0', '#ee9136'][i]; g.lineWidth = 2.6; g.beginPath(); g.ellipse(0, 0, 4.6, 3.6, -.3, 0, 7); g.fill(); g.beginPath(); g.moveTo(4, -1); g.lineTo(4, -17); g.quadraticCurveTo(11, -14, 11, -7); g.stroke(); g.restore(); }
        if (m.lift) { const p = t % 4; if (p > 1.6 && p < 3.5) for (let i = 0; i < 14; i++) { const q = ((p - 1.6) / .95 + i * .37) % 1, x = 160 + (i * 37) % 74, y = 118 + q * 130; g.save(); g.globalAlpha = Math.min(1, 4 * q, 4 * (1 - q), 5 * (3.5 - p), 5 * (p - 1.6)); if (i % 3) { g.translate(x, y); g.rotate(q * 6 + i); g.fillStyle = ['#ff5fa8', '#ffc72e', '#7c4fd0', '#3fa7e0'][i % 4]; g.fillRect(-4, -2.5, 8, 5); } else star(x, y, 6, ['#ffc72e', '#ff8cc4'][i % 2], q * 5); g.restore(); } } // confetti
        if (m.rage) [['#', 178, 150, 0], ['!', 204, 132, .5], ['@', 222, 166, .25], ['%', 194, 186, .75], ['*', 226, 204, .1], ['&', 172, 128, .6]].forEach(([c, x, y, o], i) => { const p = (t / 2 + o) % 1, z = Math.sin(p * Math.PI); if (z > .05) { g.save(); g.translate(x, y - 8 * p); g.rotate((i % 2 ? 1 : -1) * .2); g.scale(z, z); text(c, 0, 0, 30, i % 2 ? INK : RED); g.restore(); } });
        const say = m.chat ? !api.bare && st.line : m.say; // the desk screen writes the random lines itself
        if (say && m.bg) sticker(say, t - st.since, st.now, m); else if (say) { g.save(); g.globalAlpha = Math.max(0, cur.say - .5) * 2; g.font = "25px 'Gochi Hand', cursive"; const z = Math.min(25, 25 * 226 / g.measureText(say.join(' ')).width); g.font = z + "px 'Gochi Hand', cursive"; const p = g.measureText(say[0] + ' ').width, w = p + g.measureText(say[1]).width, y = 19 + Math.sin(t * 3) * .8; text(say[0], 120 - w / 2, y, z, INK, 'left'); text(say[1], 120 - w / 2 + p, y, z, RED, 'left'); g.restore(); }
        else if (!api.bare && !m.story && !m.play) text(st.now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }), 120, 19, 25, m.zzz ? '#d9d4f5' : INK);
        if (m.zzz) for (let i = 0; i < 3; i++) { const p = (t * .35 + i / 3) % 1; g.globalAlpha = Math.sin(p * Math.PI); const x = 156 + p * 48 + 6 * Math.sin(p * 9), y = 176 - p * 52, r = 4 + p * 7; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y - r); g.lineTo(x - r, y + r); g.lineTo(x + r, y + r); g.strokeStyle = '#f0d27a'; g.lineWidth = 2.6; g.stroke(); }
        g.restore();
      },
      tap(x, y, t) { // x and y on the 240 x 320 screen
        const s = M[st.mood].sign, helper = s && s !== 'laptop';
        pokes = pokes.filter(q => (t ?? last) - q < 2.2); pokes.push(t ?? last);
        if (st.mood === 'poke') { if ((t ?? last) - st.since > 1.5) { pokes = []; api.set('side', t); } return; }
        if (!helper && pokes.length > 3) return api.set('poke', t); // poked over and over: she can't stop laughing
        if (s === 'todo' && y > 198) { const i = Math.max(0, Math.min(st.todo.length - 1, Math.round((y - 210.1) / 19.75))); st.todo[i].done = !st.todo[i].done; if (st.todo.every(o => o.done)) setTimeout(() => api.set('yay'), 500); return; }
        if (s === 'timer' && y > 206) { if (st.left <= 0) st.left = 1500; else st.run = !st.run; return; }
        const fun = ['dizzy', 'yell', 'shades', 'hawaii', 'disney', 'swoon', 'walk', 'jump', 'era', 'yay', 'cry', 'come', 'hang', 'chat', 'desk', 'curse', 'love', 'mtg', 'five', 'friday', 'concert', 'sunday', 'laugh', 'shock', 'tongue', 'sip', 'hi', 'side'], i = fun.indexOf(st.mood === 'meet' ? 'cry' : st.mood === 'knock' ? 'come' : st.mood); api.set(fun[(i + 1) % fun.length], t);
      }
    };
    return api;
  }
  return { SCENES, made, DAYLEN, BG, kicks: v => pick = v, make, fit: clockFit, tint: TINT, lines: LINES, atWork };
})();
