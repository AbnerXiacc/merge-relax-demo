(function(){
  'use strict';
  var __modules = {};
  var __cache = {};
  function __norm(p){
    var out = [];
    p.split('/').forEach(function(seg){
      if (seg === '.' || seg === '') return;
      if (seg === '..') out.pop();
      else out.push(seg);
    });
    return out.join('/');
  }
  function __dir(p){ var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
  function __def(id, fn){ __modules[id] = fn; }
  function __requireFrom(fromDir){
    return function(req){
      if (req.charAt(0) !== '.') throw new Error('只支持相对路径引用: ' + req);
      var target = __norm(fromDir ? fromDir + '/' + req : req);
      if (!/\.js$/.test(target)) target += '.js';
      if (__cache[target]) return __cache[target].exports;
      var fn = __modules[target];
      if (!fn) throw new Error('模块未找到: ' + target);
      var mod = { exports: {} };
      __cache[target] = mod;
      fn(mod, mod.exports, __requireFrom(__dir(target)));
      return mod.exports;
    };
  }
  window.__loadGame = function(){
    return __requireFrom('')('./main.js');
  };
  window.__def = __def;
})();

__def("config.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEAL_OFF = exports.DEAL_COUNT = exports.RARITY_ORDER = exports.RARITY = exports.CAT_RARITY = exports.CAT_SERIES_TABS = exports.CAT_SERIES = exports.TALENT_SLOTS = exports.TALENT_GROUPS = exports.TALENT_UNLOCK_COUNT = exports.ITEMS = exports.PREVIEW = exports.COMBO = exports.CLEAR = exports.SHARE_TITLES = exports.FEEDBACK = exports.CAT_TOTAL_CAP = exports.CAT_CAP_PER_KIND = exports.CAT_COLORS = exports.CAT_KINDS = exports.OVER_LINES = exports.RULES = exports.STAGE = exports.LAYOUT = exports.PHYSICS = exports.SPAWN_LEVELS = exports.BURST_NEED = exports.MAX_LEVEL = exports.LEVELS = exports.DESIGN_HEIGHT = exports.DESIGN_WIDTH = void 0;
exports.stageTarget = stageTarget;
exports.pickOverLine = pickOverLine;
exports.shareTitle = shareTitle;
exports.scoreOfLevel = scoreOfLevel;
exports.DESIGN_WIDTH = 375;
exports.DESIGN_HEIGHT = 667;
exports.LEVELS = [
    { r: 0, color: '#FFFFFF', name: '空' },
    { r: 10.5, color: '#FFD9C7', name: '小奶猫' },
    { r: 14.9, color: '#F6D6E4', name: '布偶猫' },
    { r: 21.1, color: '#FFE9AE', name: '三花猫' },
    { r: 29.9, color: '#BBD5E8', name: '蓝猫' },
    { r: 42.4, color: '#FFC08A', name: '橘猫' },
    { r: 60, color: '#F79A7A', name: '大肥猫' },
];
exports.MAX_LEVEL = exports.LEVELS.length - 1;
exports.BURST_NEED = 3;
exports.SPAWN_LEVELS = [1, 1, 2, 2, 3];
exports.PHYSICS = {
    gravity: 2100,
    restitution: 0.26,
    airFriction: 0.999,
    groundFriction: 0.94,
    rollFriction: 0.985,
    sleepSpeed: 18,
    maxStepDistance: 4.5,
};
exports.LAYOUT = {
    hudHeight: 96,
    aimGap: 6,
};
exports.STAGE = {
    baseTarget: 600,
    targetStep: 400,
    targetAccel: 260,
};
function stageTarget(stage) {
    const n = Math.max(1, stage) - 1;
    return exports.STAGE.baseTarget + exports.STAGE.targetStep * n + exports.STAGE.targetAccel * n * n;
}
exports.RULES = {
    dangerLineY: 174,
    dangerGraceSec: 1.6,
    dropCooldownSec: 0.42,
};
exports.OVER_LINES = [
    '小菜鸡，你败了',
    '嗯，在你这个水平很不错了',
    '你知道，我原先很看好你的',
    '我曾经对你充满期待',
    '就这？我还以为你要发力了',
    '我数了下，你一共失误了 1 次，就是刚才那次',
    '别急，慢慢来，反正也过不了',
    '你上一把也是这么想的吧',
    '很好，你成功证明了这游戏确实有点难',
    '手抖是正常的，一直抖就不太正常了',
    '要不要先喝口水，冷静一下',
    '你的球很有想法，只是不听你的',
    '我建议把这局存下来，当反面教材',
    '已经很接近了，接近第 1 关',
    '这次失败得很有个人风格',
    '你要不要考虑换个更适合你的游戏',
    '看得出来你很想赢，可惜看不太出来',
    '没关系，反正也没人在看',
];
function pickOverLine() {
    return exports.OVER_LINES[Math.floor(Math.random() * exports.OVER_LINES.length)];
}
exports.CAT_KINDS = [
    { name: '奶白', body: '#FFE0C8', ear: '#FFC6A5' },
    { name: '布偶', body: '#F8DCE6', ear: '#EFA6BE' },
    { name: '奶油', body: '#FFEFC2', ear: '#F5CE7E' },
    { name: '雾蓝', body: '#CFE0EE', ear: '#9DBFD6' },
    { name: '橘胖', body: '#FFD3A8', ear: '#F5A867' },
    { name: '丁香', body: '#DCD0F5', ear: '#B3A0E8' },
    { name: '奶牛', body: '#E8E4E0', ear: '#4A4145' },
    { name: '暹罗', body: '#E6D6C4', ear: '#6B4E3D' },
    { name: '狸花', body: '#D9CDBB', ear: '#7A6A55' },
    { name: '玄猫', body: '#5F5A62', ear: '#3B3740' },
    { name: '缅因', body: '#D7C3A8', ear: '#8A6A4B' },
    { name: '英短', body: '#C9D3DC', ear: '#7E8C9A' },
    { name: '折耳', body: '#F2D6C9', ear: '#D79E86' },
    { name: '布丁', body: '#FFE9B8', ear: '#F0C063' },
    { name: '焦糖', body: '#E9C6A0', ear: '#B67B45' },
    { name: '抹茶', body: '#D5E8C8', ear: '#9CC47F' },
    { name: '海盐', body: '#D6E9EC', ear: '#94C3C9' },
    { name: '蜜桃', body: '#FFD9CF', ear: '#F49F8C' },
    { name: '樱花', body: '#FBE0EA', ear: '#EDA3BE' },
    { name: '葡萄', body: '#E2D6F2', ear: '#A98FD1' },
    { name: '薄荷', body: '#D2EEE2', ear: '#8FCDB4' },
    { name: '柠檬', body: '#FAF3C0', ear: '#E6D468' },
    { name: '可可', body: '#D8C3B4', ear: '#9C7862' },
    { name: '芝麻', body: '#CFC8C0', ear: '#6E655C' },
    { name: '银渐层', body: '#E4E6E8', ear: '#9AA0A6' },
    { name: '三花', body: '#F0DFD0', ear: '#C98F6B' },
    { name: '玳瑁', body: '#C9B4A4', ear: '#6B5240' },
    { name: '山猫', body: '#CDBFAE', ear: '#7E6A52' },
    { name: '雪球', body: '#F7F3EF', ear: '#C9C0B8' },
    { name: '团子', body: '#F5E4D6', ear: '#D3A98C' },
];
exports.CAT_COLORS = exports.CAT_KINDS;
exports.CAT_CAP_PER_KIND = 5;
exports.CAT_TOTAL_CAP = exports.CAT_KINDS.length * exports.CAT_CAP_PER_KIND;
exports.FEEDBACK = {
    vibrate: false,
};
exports.SHARE_TITLES = [
    (score, _best, stage) => `我打到第 ${stage} 关，${score} 分，你能过几关`,
    (_score, best, _stage) => `合成大肥猫：历史最高 ${best} 分，来超越我`,
    (_score, _best, stage) => `这游戏看着简单，我卡在第 ${stage} 关了`,
    (_score, best, _stage) => `滑一下、松手、球落下，我玩了半小时才 ${best} 分`,
    (_score, _best, _stage) => `两个一样的球撞一起就升级，试试你能到第几关`,
];
function shareTitle(score, best, stage) {
    const i = Math.floor(Math.random() * exports.SHARE_TITLES.length);
    return exports.SHARE_TITLES[i](score, best, stage);
}
function scoreOfLevel(level) {
    return level * 10;
}
exports.CLEAR = {
    everyStages: 5,
    durationSec: 40,
    ballCountBase: 26,
    ballCountStep: 4,
    maxLevel: 4,
    minChain: 3,
    targetPerBall: 40,
    refillDelaySec: 0.32,
    maxBalls: 58,
    touchSlack: 8,
    timeBonusPerSec: 8,
};
exports.COMBO = {
    windowSec: 1.2,
    trigger: 3,
    frenzySec: 4,
    frenzyMul: 1.5,
    perCombo: 5,
    maxCombo: 9,
};
exports.PREVIEW = { base: 2, max: 3 };
exports.ITEMS = {
    undoPerStage: 1,
    shakePerStage: 1,
    drumPerStage: 1,
    shakeSec: 1.2,
    shakeImpulse: 90,
    shakePull: 1100,
    drumSec: 2.6,
    drumSpin: 4.2,
    drumOutward: 90,
    drumJitter: 220,
    drumCenterY: 470,
    drumRadius: 150,
};
exports.TALENT_UNLOCK_COUNT = 3;
exports.TALENT_GROUPS = [
    { id: 'cream', name: '奶白系', short: '奶白', desc: '过关额外多得 1 只猫', members: [0, 2, 21] },
    { id: 'orange', name: '橘胖系', short: '橘胖', desc: '所有合成得分 +15%', members: [4, 13, 14] },
    { id: 'cow', name: '奶牛系', short: '奶牛', desc: '每关多 1 次撤回', members: [6, 9, 22, 23] },
    { id: 'ragdoll', name: '布偶系', short: '布偶', desc: '预览多看到 1 个球', members: [1, 5, 17, 18] },
    { id: 'siam', name: '暹罗系', short: '暹罗', desc: '警戒线缓冲 +0.8 秒', members: [7, 8, 10, 12] },
    { id: 'mint', name: '薄荷系', short: '薄荷', desc: '每 10 次合成掉 1 个三级球', members: [15, 16, 19, 20] },
    { id: 'silver', name: '银渐层系', short: '银渐层', desc: '连锁判定窗口 1.2 → 2.0 秒', members: [3, 11, 24, 28] },
    { id: 'tortoise', name: '玳瑁系', short: '玳瑁', desc: '大肥猫对撞爆掉时多给 1 只猫', members: [25, 26, 27, 29] },
];
exports.TALENT_SLOTS = 2;
exports.CAT_SERIES = [
    'normal',
    'normal',
    'sweet',
    'plant',
    'normal',
    'plant',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
    'sweet',
    'sweet',
    'plant',
    'plant',
    'sweet',
    'plant',
    'plant',
    'plant',
    'plant',
    'sweet',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
    'normal',
];
exports.CAT_SERIES_TABS = [
    { id: 'all', label: '全部' },
    { id: 'normal', label: '普通系' },
    { id: 'sweet', label: '甜品系' },
    { id: 'plant', label: '花草系' },
];
exports.CAT_RARITY = [
    'N',
    'R',
    'N',
    'R',
    'N',
    'R',
    'N',
    'R',
    'N',
    'SR',
    'R',
    'N',
    'N',
    'N',
    'R',
    'R',
    'R',
    'N',
    'SR',
    'SR',
    'SR',
    'SR',
    'R',
    'N',
    'SR',
    'N',
    'SSR',
    'SSR',
    'R',
    'N',
];
exports.RARITY = {
    N: { label: '普通', color: '#8A7A66', bg: '#F1E8DC', coin: 1200, fish: 8 },
    R: { label: '稀有', color: '#3F72C4', bg: '#E1ECFB', coin: 3600, fish: 30 },
    SR: { label: '史诗', color: '#8350C4', bg: '#EDE1FA', coin: 0, fish: 260 },
    SSR: { label: '传说', color: '#B8852B', bg: '#FBF0D2', coin: 0, fish: 900 },
};
exports.RARITY_ORDER = ['N', 'R', 'SR', 'SSR'];
exports.DEAL_COUNT = 3;
exports.DEAL_OFF = 0.8;

});

__def("core/chain.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.near = near;
exports.ballAt = ballAt;
exports.extendChain = extendChain;
exports.chainScore = chainScore;
const config_1 = require("../config");
function near(a, b) {
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    return d <= a.r + b.r + config_1.CLEAR.touchSlack;
}
function ballAt(balls, x, y) {
    for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (Math.hypot(b.x - x, b.y - y) <= b.r + 6)
            return b;
    }
    return null;
}
function extendChain(balls, chain, x, y) {
    const hit = ballAt(balls, x, y);
    if (!hit)
        return chain;
    if (chain.indexOf(hit.id) >= 0)
        return chain;
    if (chain.length === 0)
        return [hit.id];
    const head = balls.find((b) => b.id === chain[0]);
    const tail = balls.find((b) => b.id === chain[chain.length - 1]);
    if (!head || !tail)
        return chain;
    if (hit.level !== head.level)
        return chain;
    if (!near(tail, hit) && !near(head, hit))
        return chain;
    return chain.concat(hit.id);
}
function chainScore(balls, chain) {
    let sum = 0;
    for (const id of chain) {
        const b = balls.find((x) => x.id === id);
        if (b)
            sum += b.level * 10;
    }
    return sum * chain.length;
}

});

__def("core/layout.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeViewport = computeViewport;
exports.screenToDesign = screenToDesign;
exports.designToScreen = designToScreen;
function computeViewport(windowWidth, windowHeight, pixelRatio, designWidth, designHeight, safeTop = 0, safeBottom = 0) {
    const scale = windowWidth / designWidth;
    const drawK = scale * pixelRatio;
    const drawH = windowHeight / scale;
    const topInset = Math.max(0, safeTop / scale);
    const bottomInset = Math.max(0, safeBottom / scale);
    let offsetY = 0;
    if (drawH > designHeight) {
        const slack = drawH - topInset - bottomInset - designHeight;
        offsetY = topInset + Math.max(0, slack / 2);
    }
    return { scale, drawK, drawH, offsetY, topInset, bottomInset };
}
function screenToDesign(x, y, vp) {
    return { x: x / vp.scale, y: y / vp.scale - vp.offsetY };
}
function designToScreen(x, y, vp) {
    return { x: x * vp.scale, y: (y + vp.offsetY) * vp.scale };
}

});

__def("core/physics.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBall = createBall;
exports.resetIdCounter = resetIdCounter;
exports.substep = substep;
exports.stepWorld = stepWorld;
let nextId = 1;
function createBall(x, y, level, radius) {
    return {
        id: nextId++,
        x,
        y,
        vx: 0,
        vy: 0,
        r: radius,
        level,
        asleep: false,
        landed: false,
        angle: 0,
        omega: 0,
    };
}
function resetIdCounter() {
    nextId = 1;
}
function clampToWalls(b, w) {
    var _a, _b;
    const left = (_a = w.left) !== null && _a !== void 0 ? _a : 0;
    const right = (_b = w.right) !== null && _b !== void 0 ? _b : w.width;
    if (b.x - b.r < left) {
        b.x = left + b.r;
        b.vx = Math.abs(b.vx) * w.restitution;
    }
    else if (b.x + b.r > right) {
        b.x = right - b.r;
        b.vx = -Math.abs(b.vx) * w.restitution;
    }
    if (b.y - b.r < 0) {
        b.y = b.r;
        if (b.vy < 0)
            b.vy = 0;
    }
}
function collideGround(b, w) {
    if (b.y + b.r > w.groundY) {
        b.y = w.groundY - b.r;
        b.landed = true;
        if (b.vy > 0) {
            b.vy = -b.vy * w.restitution;
            b.vx *= w.groundFriction;
        }
        if (Math.abs(b.vy) < w.sleepSpeed)
            b.vy = 0;
        b.omega = b.vx / b.r;
        b.vx *= w.rollFriction;
    }
}
const TOPPLE_CHANCE = 0.02;
const TOPPLE_SPEED = 6;
function applyToplle(upper, w) {
    var _a, _b;
    if (upper.asleep)
        return;
    const wl = (_a = w.left) !== null && _a !== void 0 ? _a : 0;
    const wr = (_b = w.right) !== null && _b !== void 0 ? _b : w.width;
    if (upper.x - upper.r < wl + 2 || upper.x + upper.r > wr - 2)
        return;
    if (Math.abs(upper.vx) > 30)
        return;
    if (Math.random() > TOPPLE_CHANCE)
        return;
    upper.asleep = false;
    upper.vx += (Math.random() < 0.5 ? -1 : 1) * TOPPLE_SPEED;
}
function applyContactFriction(a, b, nx, ny, effA, effB, effSum) {
    a.omega = a.vx / a.r;
    b.omega = b.vx / b.r;
    if (effSum <= 0)
        return;
    const tx = -ny;
    const ty = nx;
    const vtA = a.vx * tx + a.vy * ty;
    const vtB = b.vx * tx + b.vy * ty;
    const vRel = vtA - vtB;
    const stack = Math.abs(ny) > 0.75;
    const mu = stack ? 0.45 : 0.12;
    const dvT = -vRel * mu;
    if (effA > 0) {
        a.vx += dvT * tx * (effA / effSum);
        a.vy += dvT * ty * (effA / effSum);
    }
    if (effB > 0) {
        b.vx -= dvT * tx * (effB / effSum);
        b.vy -= dvT * ty * (effB / effSum);
    }
    const massGap = effA === 0 || effB === 0 || effA / effB > 5 || effB / effA > 5;
    if (stack && massGap && Math.abs(vRel) < 18) {
        const va = a.vx * tx + a.vy * ty;
        const vb = b.vx * tx + b.vy * ty;
        const diff = va - vb;
        if (effA > 0 && effB > 0) {
            a.vx -= diff * tx * (effA / effSum);
            a.vy -= diff * ty * (effA / effSum);
            b.vx += diff * tx * (effB / effSum);
            b.vy += diff * ty * (effB / effSum);
        }
        else if (effB > 0) {
            b.vx += diff * tx;
            b.vy += diff * ty;
        }
        else if (effA > 0) {
            a.vx -= diff * tx;
            a.vy -= diff * ty;
        }
    }
}
function substep(balls, w, dt, radiusOf, maxLevel, allowMerge = true) {
    var _a, _b;
    const merges = [];
    for (const b of balls) {
        if (b.asleep)
            continue;
        b.vy += w.gravity * dt;
        b.vx *= w.airFriction;
        b.vy *= w.airFriction;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.omega * dt;
        const speed = Math.hypot(b.vx, b.vy);
        const maxSpeed = w.maxStepDistance / dt;
        if (speed > maxSpeed) {
            const k = maxSpeed / speed;
            b.vx *= k;
            b.vy *= k;
        }
        clampToWalls(b, w);
        collideGround(b, w);
    }
    const toMerge = [];
    const maxTouch = new Map();
    const burstGroups = [];
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = a.r + b.r;
            if (allowMerge &&
                a.level >= maxLevel &&
                b.level >= maxLevel &&
                dist > 0 &&
                dist < minDist + 2) {
                const k = a.id < b.id ? `${a.id}-${b.id}` : `${b.id}-${a.id}`;
                if (!maxTouch.has(k))
                    maxTouch.set(k, [a, b]);
            }
            if (dist >= minDist || dist === 0)
                continue;
            if (allowMerge && a.level === b.level && a.level < maxLevel) {
                toMerge.push([a, b]);
                continue;
            }
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            const push = Math.min(overlap + 0.04, 2.5);
            const statA = a.asleep || a.landed;
            const statB = b.asleep || b.landed;
            const mA = a.r * a.r * a.r * (statA ? 3 : 1);
            const mB = b.r * b.r * b.r * (statB ? 3 : 1);
            const invA = 1 / mA;
            const invB = 1 / mB;
            const invSum = invA + invB;
            let shareA = invA / invSum;
            let shareB = invB / invSum;
            if (shareA < 0.05)
                shareA = 0;
            if (shareB < 0.05)
                shareB = 0;
            const shareSum = shareA + shareB || 1;
            shareA /= shareSum;
            shareB /= shareSum;
            a.x -= nx * push * shareA;
            a.y -= ny * push * shareA;
            b.x += nx * push * shareB;
            b.y += ny * push * shareB;
            a.asleep = false;
            b.asleep = false;
            a.landed = true;
            b.landed = true;
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            const effA = shareA === 0 ? 0 : invA;
            const effB = shareB === 0 ? 0 : invB;
            const effSum = effA + effB;
            if (vn < 0 && effSum > 0) {
                const jImp = (-(1 + w.restitution) * vn) / effSum;
                a.vx -= jImp * nx * effA;
                a.vy -= jImp * ny * effA;
                b.vx += jImp * nx * effB;
                b.vy += jImp * ny * effB;
            }
            applyContactFriction(a, b, nx, ny, effA, effB, effSum);
            if (Math.abs(ny) > 0.9 && Math.abs(vn) < 30) {
                applyToplle(a.y < b.y ? a : b, w);
            }
        }
    }
    if (toMerge.length > 0) {
        const dead = new Set();
        for (const [a, b] of toMerge) {
            if (dead.has(a.id) || dead.has(b.id))
                continue;
            dead.add(a.id);
            dead.add(b.id);
            const level = a.level + 1;
            const r = radiusOf(level);
            const merged = createBall((a.x + b.x) / 2, (a.y + b.y) / 2, level, r);
            merged.vx = (a.vx + b.vx) * 0.35 + (Math.random() * 2 - 1) * 22;
            merged.vy = (a.vy + b.vy) * 0.35 - 120;
            balls.push(merged);
            merges.push({ level, newLevel: level, x: merged.x, y: merged.y, score: level * 10 });
        }
        for (let i = balls.length - 1; i >= 0; i--) {
            if (dead.has(balls[i].id))
                balls.splice(i, 1);
        }
    }
    {
        const left = (_a = w.left) !== null && _a !== void 0 ? _a : 0;
        const right = (_b = w.right) !== null && _b !== void 0 ? _b : w.width;
        for (const b of balls) {
            if (b.x - b.r < left)
                b.x = left + b.r;
            if (b.x + b.r > right)
                b.x = right - b.r;
            if (b.y + b.r > w.groundY)
                b.y = w.groundY - b.r;
            if (b.y - b.r < 0)
                b.y = b.r;
        }
    }
    if (maxTouch.size >= 3) {
        const ids = [];
        const byId = new Map();
        for (const [p, q] of maxTouch.values()) {
            if (!byId.has(p.id)) {
                byId.set(p.id, p);
                ids.push(p.id);
            }
            if (!byId.has(q.id)) {
                byId.set(q.id, q);
                ids.push(q.id);
            }
        }
        const touches = (x, y) => maxTouch.has(x < y ? `${x}-${y}` : `${y}-${x}`);
        let found = null;
        for (let i = 0; i < ids.length && !found; i++) {
            for (let j = i + 1; j < ids.length && !found; j++) {
                if (!touches(ids[i], ids[j]))
                    continue;
                for (let k = j + 1; k < ids.length; k++) {
                    if (touches(ids[i], ids[k]) && touches(ids[j], ids[k])) {
                        found = [byId.get(ids[i]), byId.get(ids[j]), byId.get(ids[k])];
                        break;
                    }
                }
            }
        }
        if (found)
            burstGroups.push(found);
    }
    if (burstGroups.length > 0) {
        const dead = new Set();
        for (const group of burstGroups) {
            let sx = 0;
            let sy = 0;
            for (const b of group) {
                sx += b.x;
                sy += b.y;
                dead.add(b.id);
            }
            merges.push({
                level: group[0].level,
                newLevel: 0,
                x: sx / group.length,
                y: sy / group.length,
                score: group[0].level * 20 * group.length,
                burst: true,
            });
        }
        for (let i = balls.length - 1; i >= 0; i--) {
            if (dead.has(balls[i].id))
                balls.splice(i, 1);
        }
    }
    for (const b of balls) {
        if (Math.abs(b.vx) < 2 && Math.abs(b.vy) < 2 && b.y + b.r > w.groundY - 2) {
            b.asleep = true;
            b.vx = 0;
            b.vy = 0;
            b.omega = 0;
        }
    }
    return merges;
}
function stepWorld(balls, w, dtSec, radiusOf, maxLevel, substeps = 6, allowMerge = true) {
    const sub = dtSec / substeps;
    const all = [];
    for (let s = 0; s < substeps; s++) {
        all.push(...substep(balls, w, sub, radiusOf, maxLevel, allowMerge));
    }
    return all;
}

});

__def("core/state.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameState = exports.WORLD = void 0;
exports.radiusOf = radiusOf;
const config_1 = require("../config");
const physics_1 = require("./physics");
const chain_1 = require("./chain");
const W = {
    width: config_1.DESIGN_WIDTH,
    height: config_1.DESIGN_HEIGHT,
    left: 43,
    right: 302,
    groundY: 522,
    gravity: config_1.PHYSICS.gravity,
    restitution: config_1.PHYSICS.restitution,
    airFriction: config_1.PHYSICS.airFriction,
    groundFriction: config_1.PHYSICS.groundFriction,
    rollFriction: config_1.PHYSICS.rollFriction,
    sleepSpeed: config_1.PHYSICS.sleepSpeed,
    maxStepDistance: config_1.PHYSICS.maxStepDistance,
};
exports.WORLD = W;
function radiusOf(level) {
    return config_1.LEVELS[Math.min(level, config_1.MAX_LEVEL)].r;
}
function randomSpawnLevel() {
    return config_1.SPAWN_LEVELS[Math.floor(Math.random() * config_1.SPAWN_LEVELS.length)];
}
function dayKey() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
class GameState {
    get previewCount() {
        return Math.min(config_1.PREVIEW.max, config_1.PREVIEW.base + (this.hasTalent('ragdoll') ? 1 : 0));
    }
    get nextLevel() {
        return this.queue[0] || 1;
    }
    get previewLevels() {
        return this.queue.slice(0, this.previewCount);
    }
    ballImage(level) {
        return this.ballImages[Math.max(0, Math.min(7, level))] || undefined;
    }
    constructor(storage) {
        this.storage = storage;
        this.balls = [];
        this.particles = [];
        this.score = 0;
        this.best = 0;
        this.stage = 1;
        this.bestStage = 1;
        this.todayBest = 0;
        this.endlessBest = 0;
        this.todayKey = 0;
        this.stageStartScore = 0;
        this.status = 'ready';
        this.aimX = config_1.DESIGN_WIDTH / 2;
        this.queue = [];
        this.combo = 0;
        this.comboTimer = 0;
        this.frenzyLeft = 0;
        this.frenzyCount = 0;
        this.items = { undo: 0, shake: 0, drum: 0 };
        this.shakeLeft = 0;
        this.drumLeft = 0;
        this.drumClock = 0;
        this.roster = [];
        this.talentOpen = false;
        this.toastLine = '';
        this.toastLeft = 0;
        this.lastToast = '';
        this.mergesSinceMint = 0;
        this.cooldown = 0;
        this.dangerTimer = 0;
        this.overLine = '';
        this.inviteBest = 0;
        this.catCounts = config_1.CAT_KINDS.map(() => 0);
        this.catVariant = 0;
        this.catHouseOpen = false;
        this.shopOpen = false;
        this.shopReturn = 'house';
        this.shopFilter = 'all';
        this.shopPage = 0;
        this.walletCoin = 0;
        this.walletFish = 0;
        this.rewardSettled = false;
        this.pauseOpen = false;
        this.catHouseFilter = 'all';
        this.catHousePage = 0;
        this.userCatImage = null;
        this.catImages = [];
        this.ballImages = [];
        this.uiImages = {};
        this.talentArt = [];
        this.catFlash = 0;
        this.shake = 0;
        this.mode = 'merge';
        this.endless = false;
        this.clearTimeLeft = 0;
        this.clearTarget = 0;
        this.clearScore = 0;
        this.chain = [];
        this.clearBonus = 0;
        this.clearReward = false;
        this.refillLeft = 0;
        this.refillBudget = 0;
        this.refillTimer = 0;
        this.reviveUsed = false;
        this.bestFlushed = 0;
        this.undoSnapshot = null;
        this.best = storage.get('best') || 0;
        this.endlessBest = storage.get('endlessBest') || 0;
        this.bestStage = storage.get('bestStage') || 1;
        this.todayKey = dayKey();
        if (storage.get('dayKey') === this.todayKey) {
            this.todayBest = storage.get('dayBest') || 0;
        }
        else {
            storage.set('dayKey', this.todayKey);
            storage.set('dayBest', 0);
        }
        for (let i = 0; i < this.catCounts.length; i++) {
            this.catCounts[i] = Math.min(config_1.CAT_CAP_PER_KIND, storage.get(`cat${i}`) || 0);
        }
        this.walletCoin = storage.get('coin') || 0;
        this.walletFish = storage.get('fish') || 0;
        this.loadRoster();
        this.autoRoster();
        this.refillQueue();
        this.resetItems();
    }
    get comboWindow() {
        return this.hasTalent('silver') ? 2.0 : config_1.COMBO.windowSec;
    }
    get dangerGrace() {
        return config_1.RULES.dangerGraceSec + (this.hasTalent('siam') ? 0.8 : 0);
    }
    get scoreMul() {
        let m = 1;
        if (this.frenzyLeft > 0)
            m *= config_1.COMBO.frenzyMul;
        if (this.hasTalent('orange'))
            m *= 1.15;
        return m;
    }
    get cats() {
        return this.catCounts.reduce((a, b) => a + b, 0);
    }
    get catCap() {
        return config_1.CAT_TOTAL_CAP;
    }
    grantCat() {
        const available = [];
        for (let i = 0; i < this.catCounts.length; i++) {
            if (this.catCounts[i] < config_1.CAT_CAP_PER_KIND)
                available.push(i);
        }
        if (available.length === 0)
            return -1;
        const kind = available[Math.floor(Math.random() * available.length)];
        this.catCounts[kind] += 1;
        this.catVariant = kind;
        this.storage.set(`cat${kind}`, this.catCounts[kind]);
        return kind;
    }
    get stageRewardCoin() {
        return Math.max(0, Math.round(this.stageProgress));
    }
    get stageRewardFish() {
        return Math.round(Math.max(0, this.stageProgress) / 40);
    }
    settleStageReward() {
        if (this.rewardSettled)
            return;
        this.rewardSettled = true;
        this.walletCoin += this.stageRewardCoin;
        this.walletFish += this.stageRewardFish;
        this.storage.set('coin', this.walletCoin);
        this.storage.set('fish', this.walletFish);
    }
    get deals() {
        const seed = this.todayKey || 1;
        const out = [];
        for (let i = 0; i < config_1.DEAL_COUNT; i++) {
            const k = (seed + i * 7) % config_1.CAT_KINDS.length;
            if (!out.includes(k))
                out.push(k);
        }
        return out;
    }
    priceOf(kind) {
        const rarity = config_1.CAT_RARITY[kind];
        const meta = config_1.RARITY[rarity];
        const off = this.deals.includes(kind);
        const f = off ? config_1.DEAL_OFF : 1;
        return {
            coin: meta.coin ? Math.round(meta.coin * f) : 0,
            fish: Math.round(meta.fish * f),
            rarity,
            off,
        };
    }
    canBuy(kind) {
        return !this.catHouseOwned(kind);
    }
    catHouseOwned(kind) {
        return (this.catCounts[kind] || 0) >= config_1.CAT_CAP_PER_KIND;
    }
    buyCat(kind) {
        if (this.catHouseOwned(kind))
            return 'max';
        const p = this.priceOf(kind);
        if (p.coin > 0) {
            if (this.walletCoin < p.coin)
                return 'poor';
            this.walletCoin -= p.coin;
            this.storage.set('coin', this.walletCoin);
        }
        else {
            if (this.walletFish < p.fish)
                return 'poor';
            this.walletFish -= p.fish;
            this.storage.set('fish', this.walletFish);
        }
        this.catCounts[kind] += 1;
        this.catVariant = kind;
        this.storage.set(`cat${kind}`, this.catCounts[kind]);
        this.catFlash = 1.2;
        return 'ok';
    }
    shopKinds() {
        const all = config_1.CAT_KINDS.map((_, i) => i);
        if (this.shopFilter === 'all')
            return all;
        return all.filter((i) => config_1.CAT_RARITY[i] === this.shopFilter);
    }
    get target() {
        return this.endless ? Number.POSITIVE_INFINITY : (0, config_1.stageTarget)(this.stage);
    }
    get stageProgress() {
        return this.score - this.stageStartScore;
    }
    get stageRatio() {
        if (!isFinite(this.target))
            return 0;
        return Math.max(0, Math.min(1, this.stageProgress / this.target));
    }
    reset() {
        this.stage = 1;
        this.stageStartScore = 0;
        this.score = 0;
        this.reviveUsed = false;
        this.mode = 'merge';
        this.clearBoard();
        this.status = 'playing';
        this.rewardSettled = false;
    }
    nextStage() {
        this.stage += 1;
        if (this.stage > this.bestStage) {
            this.bestStage = this.stage;
            this.storage.set('bestStage', this.bestStage);
        }
        this.stageStartScore = this.score;
        this.clearBoard();
        this.beginStage();
    }
    beginStage() {
        if (this.stage % config_1.CLEAR.everyStages === 0) {
            this.startClearStage();
            return;
        }
        this.mode = 'merge';
        this.status = 'playing';
        this.rewardSettled = false;
    }
    startClearStage() {
        this.mode = 'clear';
        this.clearScore = 0;
        this.clearTimeLeft = config_1.CLEAR.durationSec;
        this.clearBonus = 0;
        this.clearReward = false;
        this.chain = [];
        this.refillLeft = 0;
        this.refillTimer = 0;
        this.balls = [];
        this.particles = [];
        this.dangerTimer = 0;
        this.shake = 0;
        const loops = Math.floor(this.stage / config_1.CLEAR.everyStages) - 1;
        const want = config_1.CLEAR.ballCountBase + Math.max(0, loops) * config_1.CLEAR.ballCountStep;
        this.clearTarget = Math.round(want * 2 * config_1.CLEAR.targetPerBall);
        this.refillBudget = want;
        this.scatter(want);
        this.status = 'playing';
        this.rewardSettled = false;
    }
    scatter(count) {
        var _a, _b;
        const top = config_1.RULES.dangerLineY + 26;
        const wallL = ((_a = W.left) !== null && _a !== void 0 ? _a : 0) + 6;
        const wallR = ((_b = W.right) !== null && _b !== void 0 ? _b : config_1.DESIGN_WIDTH) - 6;
        const bottom = W.groundY - 18;
        let placed = 0;
        let guard = 0;
        while (placed < count && guard < count * 60) {
            guard++;
            const level = 1 + Math.floor(Math.random() * config_1.CLEAR.maxLevel);
            const r = radiusOf(level);
            const x = wallL + r + Math.random() * Math.max(0, wallR - wallL - r * 2);
            const yBottom = Math.min(bottom, W.groundY - r - 8);
            const y = top + Math.random() * Math.max(10, yBottom - top);
            let ok = true;
            for (const b of this.balls) {
                if (Math.hypot(b.x - x, b.y - y) < b.r + r + 2) {
                    ok = false;
                    break;
                }
            }
            if (!ok)
                continue;
            const ball = (0, physics_1.createBall)(x, y, level, r);
            ball.landed = true;
            this.balls.push(ball);
            placed++;
        }
    }
    revive() {
        if (this.status !== 'over' || this.reviveUsed)
            return false;
        this.reviveUsed = true;
        const sorted = this.balls.slice().sort((a, b) => a.y - b.y);
        const drop = new Set(sorted.slice(0, Math.min(3, sorted.length)));
        this.balls = this.balls.filter((b) => !drop.has(b));
        this.dangerTimer = 0;
        this.overLine = '';
        this.status = 'playing';
        this.rewardSettled = false;
        return true;
    }
    restart() {
        this.stage = 1;
        this.score = 0;
        this.stageStartScore = 0;
        this.overLine = '';
        this.reviveUsed = false;
        this.mode = 'merge';
        this.clearBoard();
        this.status = 'playing';
        this.rewardSettled = false;
    }
    checkBest() {
        const key = dayKey();
        if (key !== this.todayKey) {
            this.todayKey = key;
            this.todayBest = 0;
            this.storage.set('dayKey', key);
            this.storage.set('dayBest', 0);
        }
        if (!this.endless && this.score > this.todayBest) {
            this.todayBest = this.score;
            this.storage.set('dayBest', this.todayBest);
        }
        if (this.endless) {
            if (this.score <= this.endlessBest)
                return;
            this.endlessBest = this.score;
            this.storage.set('endlessBest', this.endlessBest);
            return;
        }
        if (this.score <= this.best)
            return;
        this.best = this.score;
        if (this.best - this.bestFlushed >= 50) {
            this.bestFlushed = this.best;
            this.storage.set('best', this.best);
        }
    }
    clearBoard() {
        this.balls = [];
        this.particles = [];
        this.chain = [];
        this.refillLeft = 0;
        this.refillTimer = 0;
        this.cooldown = 0;
        this.dangerTimer = 0;
        this.shake = 0;
        this.aimX = config_1.DESIGN_WIDTH / 2;
        this.queue = [];
        this.refillQueue();
        this.combo = 0;
        this.comboTimer = 0;
        this.frenzyLeft = 0;
        this.mergesSinceMint = 0;
        this.undoSnapshot = null;
        this.resetItems();
    }
    refillQueue() {
        while (this.queue.length < config_1.PREVIEW.max)
            this.queue.push(randomSpawnLevel());
    }
    resetItems() {
        this.items = {
            undo: config_1.ITEMS.undoPerStage + (this.hasTalent('cow') ? 1 : 0),
            shake: config_1.ITEMS.shakePerStage,
            drum: config_1.ITEMS.drumPerStage,
        };
        this.shakeLeft = 0;
        this.drumLeft = 0;
    }
    setAim(x) {
        var _a, _b;
        const r = radiusOf(this.nextLevel);
        const l = (_a = W.left) !== null && _a !== void 0 ? _a : 0;
        const rt = (_b = W.right) !== null && _b !== void 0 ? _b : W.width;
        this.aimX = Math.max(l + r, Math.min(rt - r, x));
    }
    get aimY() {
        return config_1.RULES.dangerLineY + radiusOf(this.nextLevel) + config_1.LAYOUT.aimGap;
    }
    get canShoot() {
        return this.status === 'playing' && this.mode === 'merge' && this.cooldown <= 0;
    }
    shoot() {
        if (!this.canShoot)
            return false;
        const level = this.nextLevel;
        const r = radiusOf(level);
        const ball = (0, physics_1.createBall)(this.aimX, this.aimY, level, r);
        ball.vy = 60;
        this.takeSnapshot();
        this.balls.push(ball);
        this.cooldown = config_1.RULES.dropCooldownSec;
        this.queue.shift();
        this.refillQueue();
        return true;
    }
    takeSnapshot() {
        this.undoSnapshot = {
            balls: this.balls.map((b) => (Object.assign({}, b))),
            score: this.score,
            queue: this.queue.slice(),
        };
    }
    undo() {
        if (this.mode !== 'merge' || this.status !== 'playing')
            return false;
        if (this.items.undo <= 0 || !this.undoSnapshot)
            return false;
        this.items.undo -= 1;
        this.balls = this.undoSnapshot.balls.map((b) => (Object.assign({}, b)));
        this.score = this.undoSnapshot.score;
        this.queue = this.undoSnapshot.queue.slice();
        this.undoSnapshot = null;
        this.combo = 0;
        this.comboTimer = 0;
        this.dangerTimer = 0;
        this.toastLine = '撤回了一步';
        return true;
    }
    useShake() {
        if (this.mode !== 'merge' || this.status !== 'playing')
            return false;
        if (this.items.shake <= 0)
            return false;
        this.items.shake -= 1;
        this.shakeLeft = config_1.ITEMS.shakeSec;
        this.shake = Math.max(this.shake, 0.6);
        this.toastLine = '震一震，说不定就合了';
        return true;
    }
    useDrum() {
        if (this.mode !== 'merge' || this.status !== 'playing')
            return false;
        if (this.items.drum <= 0)
            return false;
        this.items.drum -= 1;
        this.drumLeft = config_1.ITEMS.drumSec;
        this.drumClock = 0;
        this.shake = Math.max(this.shake, 0.4);
        for (const b of this.balls)
            b.asleep = false;
        this.toastLine = '滚筒转起来了';
        return true;
    }
    applyShake(dt) {
        const k = config_1.ITEMS.shakeImpulse * dt * 12;
        for (const b of this.balls) {
            b.asleep = false;
            b.vx += (Math.random() * 2 - 1) * k;
            b.vy -= Math.random() * k * 0.6;
            let nearest = null;
            let nd = 1e9;
            for (const o of this.balls) {
                if (o === b || o.level !== b.level)
                    continue;
                const d = Math.hypot(o.x - b.x, o.y - b.y);
                if (d < nd) {
                    nd = d;
                    nearest = o;
                }
            }
            if (nearest) {
                const dx = nearest.x - b.x;
                const dy = nearest.y - b.y;
                const d = Math.max(1, Math.hypot(dx, dy));
                b.vx += (dx / d) * config_1.ITEMS.shakePull * dt;
                b.vy += (dy / d) * config_1.ITEMS.shakePull * dt;
            }
            b.omega = b.vx / b.r;
        }
        this.shake = Math.max(this.shake, 0.35);
    }
    applyDrum(dt) {
        const cx = config_1.DESIGN_WIDTH / 2;
        const cy = config_1.ITEMS.drumCenterY;
        this.drumClock += dt;
        const dir = Math.cos(this.drumClock * 3.2);
        for (const b of this.balls) {
            b.asleep = false;
            const dx = b.x - cx;
            const dy = b.y - cy;
            const d = Math.max(1, Math.hypot(dx, dy));
            const nx = dx / d;
            const ny = dy / d;
            const target = config_1.ITEMS.drumSpin * dir * Math.min(d, config_1.ITEMS.drumRadius);
            const tvx = -ny * target;
            const tvy = nx * target;
            const blend = Math.min(1, dt * 6);
            b.vx += (tvx - b.vx) * blend;
            b.vy += (tvy - b.vy) * blend;
            b.vx += nx * config_1.ITEMS.drumOutward * dt;
            b.vy += ny * config_1.ITEMS.drumOutward * dt;
            b.vx += (Math.random() * 2 - 1) * config_1.ITEMS.drumJitter * dt;
            b.vy += (Math.random() * 2 - 1) * config_1.ITEMS.drumJitter * dt;
            b.omega = (b.vx * -ny + b.vy * nx) / b.r;
        }
        this.shake = Math.max(this.shake, 0.25);
    }
    itemCount(kind) {
        return this.items[kind];
    }
    addItem(kind) {
        this.items[kind] += 1;
        this.toastLine = '补了一个道具';
    }
    restartStage() {
        if (this.status !== 'playing')
            return false;
        this.score = this.stageStartScore;
        this.mode = 'merge';
        this.clearBoard();
        this.toastLine = `第 ${this.stage} 关，重来一次`;
        return true;
    }
    toHome() {
        this.stage = 1;
        this.score = 0;
        this.stageStartScore = 0;
        this.mode = 'merge';
        this.overLine = '';
        this.clearBoard();
        this.status = 'ready';
    }
    talentUnlocked(groupId) {
        const g = config_1.TALENT_GROUPS.find((x) => x.id === groupId);
        if (!g)
            return false;
        return g.members.some((i) => (this.catCounts[i] || 0) >= config_1.TALENT_UNLOCK_COUNT);
    }
    get unlockedTalents() {
        return config_1.TALENT_GROUPS.filter((g) => this.talentUnlocked(g.id)).map((g) => g.id);
    }
    hasTalent(groupId) {
        return this.roster.indexOf(groupId) >= 0;
    }
    toggleTalent(groupId) {
        if (!this.talentUnlocked(groupId))
            return;
        const i = this.roster.indexOf(groupId);
        if (i >= 0) {
            this.roster.splice(i, 1);
        }
        else {
            if (this.roster.length >= config_1.TALENT_SLOTS)
                this.roster.shift();
            this.roster.push(groupId);
        }
        this.saveRoster();
    }
    autoRoster() {
        if (this.roster.length > 0)
            return;
        const scored = this.unlockedTalents.map((id) => {
            const g = config_1.TALENT_GROUPS.find((x) => x.id === id);
            const best = Math.max(...g.members.map((i) => this.catCounts[i] || 0));
            return { id, best };
        });
        scored.sort((a, b) => b.best - a.best);
        this.roster = scored.slice(0, config_1.TALENT_SLOTS).map((x) => x.id);
        this.saveRoster();
    }
    saveRoster() {
        for (let i = 0; i < config_1.TALENT_SLOTS; i++) {
            const id = this.roster[i];
            const idx = id ? config_1.TALENT_GROUPS.findIndex((g) => g.id === id) + 1 : 0;
            this.storage.set(`tal${i}`, idx);
        }
    }
    loadRoster() {
        this.roster = [];
        for (let i = 0; i < config_1.TALENT_SLOTS; i++) {
            const idx = this.storage.get(`tal${i}`) || 0;
            if (idx > 0 && config_1.TALENT_GROUPS[idx - 1])
                this.roster.push(config_1.TALENT_GROUPS[idx - 1].id);
        }
    }
    update(dtSec) {
        const events = { merges: [], popped: 0, scoreGained: 0, gameOver: false, stageClear: false, shot: false, catReward: false, catFull: false };
        if (this.cooldown > 0)
            this.cooldown = Math.max(0, this.cooldown - dtSec);
        if (this.shake > 0)
            this.shake = Math.max(0, this.shake - dtSec * 3);
        if (this.catFlash > 0)
            this.catFlash = Math.max(0, this.catFlash - dtSec);
        if (this.comboTimer > 0) {
            this.comboTimer = Math.max(0, this.comboTimer - dtSec);
            if (this.comboTimer === 0)
                this.combo = 0;
        }
        if (this.frenzyLeft > 0)
            this.frenzyLeft = Math.max(0, this.frenzyLeft - dtSec);
        if (this.toastLine !== this.lastToast) {
            this.lastToast = this.toastLine;
            this.toastLeft = 1.8;
        }
        if (this.toastLeft > 0)
            this.toastLeft = Math.max(0, this.toastLeft - dtSec);
        if (this.status !== 'playing') {
            this.updateParticles(dtSec);
            return events;
        }
        if (this.mode === 'clear') {
            this.updateClear(dtSec, events);
            this.updateParticles(dtSec);
            return events;
        }
        if (this.shakeLeft > 0) {
            this.shakeLeft = Math.max(0, this.shakeLeft - dtSec);
            this.applyShake(dtSec);
        }
        if (this.drumLeft > 0) {
            this.drumLeft = Math.max(0, this.drumLeft - dtSec);
            this.applyDrum(dtSec);
        }
        const merges = (0, physics_1.stepWorld)(this.balls, W, dtSec, radiusOf, config_1.MAX_LEVEL);
        if (merges.length > 0) {
            for (const m of merges) {
                if (this.comboTimer > 0) {
                    this.combo = Math.min(config_1.COMBO.maxCombo, this.combo + 1);
                }
                else {
                    this.combo = 1;
                }
                this.comboTimer = this.comboWindow;
                if (this.combo >= config_1.COMBO.trigger && this.frenzyLeft <= 0) {
                    this.frenzyLeft = config_1.COMBO.frenzySec;
                    this.frenzyCount += 1;
                    this.toastLine = '猫爪时间！得分 ×1.5';
                }
                const comboBonus = (this.combo - 1) * config_1.COMBO.perCombo;
                const gained = Math.round(m.score * this.scoreMul) + comboBonus;
                this.score += gained;
                events.scoreGained += gained;
                if (m.newLevel === config_1.MAX_LEVEL) {
                    const kind = this.grantCat();
                    if (kind >= 0) {
                        events.catReward = true;
                        this.catFlash = 1.2;
                    }
                    else {
                        events.catFull = true;
                    }
                }
                if (m.burst && this.hasTalent('tortoise')) {
                    if (this.grantCat() >= 0)
                        this.catFlash = 1.2;
                }
                this.mergesSinceMint += 1;
                if (this.hasTalent('mint') && this.mergesSinceMint >= 10) {
                    this.mergesSinceMint = 0;
                    this.dropBonusBall(3);
                }
                if (m.burst) {
                    this.spawnBurst(m.x, m.y, '#FFD166', m.level * 2);
                    this.spawnBurst(m.x, m.y, config_1.LEVELS[Math.min(m.level, config_1.MAX_LEVEL)].color, m.level);
                }
                else {
                    this.spawnBurst(m.x, m.y, config_1.LEVELS[Math.min(m.level, config_1.MAX_LEVEL)].color, m.level);
                }
            }
            this.shake = Math.min(1, 0.35 + merges.length * 0.15);
            events.merges = merges;
            this.checkBest();
        }
        if (this.stageProgress >= this.target) {
            this.status = 'stageClear';
            events.stageClear = true;
            this.settleStageReward();
            if (this.hasTalent('cream') && this.grantCat() >= 0) {
                events.catReward = true;
                this.catFlash = 1.2;
            }
            this.checkBest();
            this.updateParticles(dtSec);
            return events;
        }
        let violating = false;
        for (const b of this.balls) {
            if (b.landed && b.y - b.r < config_1.RULES.dangerLineY) {
                violating = true;
                break;
            }
        }
        if (violating) {
            this.dangerTimer += dtSec;
            if (this.dangerTimer >= this.dangerGrace) {
                this.status = 'over';
                this.overLine = (0, config_1.pickOverLine)();
                events.gameOver = true;
                this.checkBest();
            }
        }
        else {
            this.dangerTimer = 0;
        }
        this.updateParticles(dtSec);
        return events;
    }
    updateClear(dtSec, events) {
        (0, physics_1.stepWorld)(this.balls, W, dtSec, radiusOf, config_1.MAX_LEVEL, 4, false);
        if (this.refillLeft > 0) {
            this.refillTimer -= dtSec;
            if (this.refillTimer <= 0) {
                const n = Math.min(this.refillLeft, 6, Math.max(0, config_1.CLEAR.maxBalls - this.balls.length));
                for (let i = 0; i < n; i++)
                    this.spawnFalling();
                this.refillLeft -= n;
                if (this.refillLeft < 0)
                    this.refillLeft = 0;
                this.refillTimer = config_1.CLEAR.refillDelaySec;
            }
        }
        this.clearTimeLeft = Math.max(0, this.clearTimeLeft - dtSec);
        const exhausted = this.balls.length === 0 && this.refillLeft === 0 && this.refillBudget === 0;
        if (this.clearTimeLeft <= 0 || exhausted) {
            this.finishClear(exhausted ? Math.ceil(this.clearTimeLeft) * config_1.CLEAR.timeBonusPerSec : 0);
            events.stageClear = true;
        }
    }
    finishClear(bonus) {
        this.chain = [];
        this.clearTimeLeft = 0;
        if (bonus > 0) {
            this.clearScore += bonus;
            this.score += bonus;
            this.clearBonus = bonus;
        }
        this.status = 'stageClear';
        this.settleStageReward();
        if (this.clearScore >= this.clearTarget) {
            const kind = this.grantCat();
            if (kind >= 0) {
                this.catFlash = 1.2;
                this.clearReward = true;
            }
        }
        this.checkBest();
    }
    get clearRemaining() {
        return this.balls.length + this.refillLeft + this.refillBudget;
    }
    spawnFalling() {
        const level = 1 + Math.floor(Math.random() * config_1.CLEAR.maxLevel);
        const r = radiusOf(level);
        const x = r + Math.random() * (config_1.DESIGN_WIDTH - r * 2);
        const y = config_1.RULES.dangerLineY - r - 6;
        const ball = (0, physics_1.createBall)(x, y, level, r);
        ball.vy = 80;
        this.balls.push(ball);
    }
    extendChainAt(x, y) {
        if (this.mode !== 'clear' || this.status !== 'playing')
            return;
        this.chain = (0, chain_1.extendChain)(this.balls, this.chain, x, y);
    }
    commitChain() {
        if (this.mode !== 'clear' || this.status !== 'playing') {
            this.chain = [];
            return 0;
        }
        if (this.chain.length < config_1.CLEAR.minChain) {
            this.chain = [];
            return 0;
        }
        const gained = (0, chain_1.chainScore)(this.balls, this.chain);
        const dead = new Set(this.chain);
        let cx = 0;
        let cy = 0;
        let n = 0;
        for (const b of this.balls) {
            if (!dead.has(b.id))
                continue;
            cx += b.x;
            cy += b.y;
            n++;
            this.spawnBurst(b.x, b.y, config_1.LEVELS[Math.min(b.level, config_1.MAX_LEVEL)].color, b.level);
        }
        if (n > 0) {
            this.spawnBurst(cx / n, cy / n, '#FFD166', 4);
        }
        this.balls = this.balls.filter((b) => !dead.has(b.id));
        this.chain = [];
        this.clearScore += gained;
        this.score += gained;
        this.shake = Math.min(1, 0.3 + n * 0.1);
        const add = Math.min(n, this.refillBudget);
        this.refillBudget -= add;
        this.refillLeft += add;
        if (this.refillTimer <= 0)
            this.refillTimer = config_1.CLEAR.refillDelaySec * 0.5;
        this.checkBest();
        return n;
    }
    dropBonusBall(level) {
        const r = radiusOf(level);
        const x = r + Math.random() * (config_1.DESIGN_WIDTH - r * 2);
        const ball = (0, physics_1.createBall)(x, config_1.RULES.dangerLineY + r + config_1.LAYOUT.aimGap, level, r);
        ball.vy = 60;
        this.balls.push(ball);
        this.toastLine = '薄荷系：掉了一个三级球';
    }
    updateParticles(dt) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= dt;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            p.vy += 900 * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.98;
        }
    }
    spawnBurst(x, y, color, level) {
        const count = Math.min(10 + level * 4, 26);
        for (let i = 0; i < count; i++) {
            const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
            const sp = 90 + Math.random() * 170;
            this.particles.push({
                x,
                y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp - 60,
                life: 0.45 + Math.random() * 0.35,
                maxLife: 0.8,
                r: 2 + Math.random() * 3,
                color,
            });
        }
    }
}
exports.GameState = GameState;

});

__def("main.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const layout_1 = require("./core/layout");
const state_1 = require("./core/state");
const assetSlots_1 = require("./render/assetSlots");
const renderer_1 = require("./render/renderer");
const config_2 = require("./config");
const adapter_1 = require("./platform/adapter");
const info = (0, adapter_1.getWindowInfo)();
const canvas = (0, adapter_1.createCanvas)();
const ctx = canvas.getContext('2d');
canvas.width = Math.round(info.windowWidth * info.pixelRatio);
canvas.height = Math.round(info.windowHeight * info.pixelRatio);
const vp = (0, layout_1.computeViewport)(info.windowWidth, info.windowHeight, info.pixelRatio, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT, info.safeTop, info.safeBottom);
const scale = vp.scale;
const drawK = vp.drawK;
const drawH = vp.drawH;
const offsetY = vp.offsetY;
const storage = { get: adapter_1.storageGet, set: adapter_1.storageSet };
const state = new state_1.GameState(storage);
let dragging = false;
let lastTs = 0;
let barPress = null;
const DEBUG_TOUCH = false;
let dbgStart = 0;
let dbgMove = 0;
let dbgEnd = 0;
let dbgLast = '-';
function toDesign(x, y) {
    return (0, layout_1.screenToDesign)(x, y, vp);
}
const launchBest = parseInt((0, adapter_1.getLaunchQuery)().b || '', 10);
if (Number.isFinite(launchBest) && launchBest > 0)
    state.inviteBest = launchBest;
(0, adapter_1.enableShareMenu)(() => (0, config_1.shareTitle)(state.score, state.best, state.stage), 'assets/share.png', () => `b=${state.best}`);
const CAT_ART_FILES = [
    'cat20_奶白', 'cat21_团子', 'cat05_布丁', 'cat08_雾蓝', 'cat19_橘斑',
    'cat11_香芋', 'cat15_波点灰', 'cat06_棕猫', 'cat00_狸花', 'cat01_玄猫',
    'cat02_缅因', 'cat03_蓝猫', 'cat04_折耳', 'cat05_布丁', 'cat06_棕猫',
    'cat07_抹茶', 'cat08_雾蓝', 'cat09_蜜桃', 'cat10_樱花', 'cat11_香芋',
    'cat12_薄荷', 'cat13_柠檬', 'cat14_巧克力', 'cat15_波点灰', 'cat16_银斑',
    'cat17_三花', 'cat18_玳瑁', 'cat00_狸花', 'cat20_奶白', 'cat21_团子',
];
CAT_ART_FILES.forEach((file, idx) => {
    (0, adapter_1.loadImage)(`assets/art/cat3/${file}.png`).then((img) => {
        if (img)
            state.catImages[idx] = img;
    });
});
for (let lv = 1; lv <= 7; lv++) {
    const idx = lv;
    (0, adapter_1.loadImage)(`assets/art/ball3/${idx}.png`).then((img) => {
        if (img)
            state.ballImages[idx] = img;
    });
}
(0, adapter_1.loadImage)('assets/art/ui/home_title.png').then((img) => {
    if (img)
        state.uiImages.home_title = img;
});
(0, adapter_1.loadImage)('assets/art/ui/home_room.jpg').then((img) => {
    if (img)
        state.uiImages.home_room = img;
});
const UI_ART = [
    ['title_logo', 'assets/art/ui2/title_logo.png'],
    ['btn_start_on', 'assets/art/ui2/btn_start_on.png'],
    ['slot_on', 'assets/art/ui2/slot_on.png'],
    ['slot_off', 'assets/art/ui2/slot_off.png'],
];
for (const slot of assetSlots_1.SLOTS) {
    (0, adapter_1.loadImage)(`assets/art/ui3/${slot.key}.png`).then((img) => {
        if (img) {
            state.uiImages[slot.key] = img;
            return;
        }
        (0, adapter_1.loadImage)(`assets/art/ui3/${slot.key}@default.png`).then((d) => {
            if (d)
                state.uiImages[slot.key] = d;
        });
    });
    for (const st of slot.states) {
        if (st === 'default')
            continue;
        (0, adapter_1.loadImage)(`assets/art/ui3/${slot.key}@${st}.png`).then((img) => {
            if (img)
                state.uiImages[`${slot.key}@${st}`] = img;
        });
    }
}
for (const [key, path] of UI_ART) {
    (0, adapter_1.loadImage)(path).then((img) => {
        if (img)
            state.uiImages[key] = img;
    });
}
for (let i = 1; i <= 8; i++) {
    const idx = i;
    (0, adapter_1.loadImage)(`assets/art/talent/ball_${idx}_${['奶白加一', '橘胖加星', '奶牛撤回', '布偶气泡', '暹罗计时', '薄荷加分', '银斑连击', '玳瑁彩蛋'][idx - 1]}.png`).then((img) => {
        if (img)
            state.talentArt[idx - 1] = img;
    });
}
const AD_UNIT_ITEM = '';
function adRefill(kind) {
    if (!AD_UNIT_ITEM) {
        state.addItem(kind);
        (0, adapter_1.toast)('广告位还没开通，先送你一次');
        return;
    }
    (0, adapter_1.showRewardedAd)(AD_UNIT_ITEM).then((ok) => {
        if (ok) {
            state.addItem(kind);
            (0, adapter_1.toast)('+1，继续');
        }
        else {
            (0, adapter_1.toast)('广告没看完，没领到');
        }
    });
}
(0, adapter_1.onTouchStart)((cx, cy) => {
    const p = toDesign(cx, cy);
    dbgStart++;
    dbgLast = `s(${Math.round(cx)},${Math.round(cy)})>d(${Math.round(p.x)},${Math.round(p.y)})`;
    if (state.pauseOpen) {
        const which = (0, renderer_1.hitPauseBtn)(p.x, p.y);
        if (which === 'resume') {
            state.pauseOpen = false;
        }
        else if (which === 'restart') {
            state.pauseOpen = false;
            state.restart();
        }
        else if (which === 'home') {
            state.pauseOpen = false;
            state.toHome();
        }
        return;
    }
    if (state.status === 'playing') {
        const hudBtn = (0, renderer_1.hitHudBtn)(p.x, p.y);
        if (hudBtn === 'pause') {
            state.pauseOpen = true;
            return;
        }
        if (hudBtn === 'settings') {
            state.pauseOpen = true;
            return;
        }
    }
    if (state.shopOpen) {
        const stab = (0, renderer_1.hitShopTab)(p.x, p.y);
        if (stab >= 0) {
            state.shopFilter = renderer_1.SHOP_TABS[stab].id;
            state.shopPage = 0;
        }
        else {
            const cell = (0, renderer_1.hitShopCell)(p.x, p.y);
            const kinds = state.shopKinds();
            if (cell >= 0) {
                const kind = kinds[state.shopPage * 9 + cell];
                if (kind !== undefined) {
                    const before = state.priceOf(kind);
                    const r = state.buyCat(kind);
                    if (r === 'ok') {
                        (0, adapter_1.toast)(`${config_1.CAT_KINDS[kind].name} · 已入住猫舍（-${before.coin > 0 ? before.coin + ' 金币' : before.fish + ' 鱼干'}）`);
                    }
                    else if (r === 'max') {
                        (0, adapter_1.toast)('这个品种已经集满 5 只啦');
                    }
                    else {
                        (0, adapter_1.toast)(before.coin > 0 ? '金币不够，再玩几关' : '鱼干不够，多过几关攒着');
                    }
                }
            }
            else if ((0, renderer_1.hitShopClose)(p.x, p.y)) {
                state.shopOpen = false;
                if (state.shopReturn === 'home')
                    state.catHouseOpen = false;
            }
        }
        return;
    }
    if (state.catHouseOpen) {
        const tab = (0, renderer_1.hitCatTab)(p.x, p.y);
        if (tab >= 0) {
            state.catHouseFilter = config_1.CAT_SERIES_TABS[tab].id;
            state.catHousePage = 0;
        }
        else if ((0, renderer_1.hitCatHouseBack)(p.x, p.y) || (0, renderer_1.hitCatHouseClose)(p.x, p.y)) {
            state.catHouseOpen = false;
        }
        else if ((0, renderer_1.hitCatHousePrev)(p.x, p.y)) {
            state.catHousePage = Math.max(0, state.catHousePage - 1);
        }
        else if ((0, renderer_1.hitCatHouseNext)(p.x, p.y)) {
            state.catHousePage = Math.min((0, renderer_1.catHousePages)(state.catHouseFilter) - 1, state.catHousePage + 1);
        }
        else if ((0, renderer_1.hitCatHouseShop)(p.x, p.y)) {
            state.shopPage = 0;
            state.shopFilter = 'all';
            state.shopReturn = 'house';
            state.shopOpen = true;
        }
        else if ((0, renderer_1.hitCatHouseCell)(p.x, p.y) >= 0) {
            const seq = state.catHousePage * 12 + (0, renderer_1.hitCatHouseCell)(p.x, p.y);
            const kind = (0, renderer_1.catKindIndices)(state.catHouseFilter)[seq];
            state.shopFilter = 'all';
            state.shopPage = kind === undefined ? 0 : Math.floor(kind / 9);
            state.shopReturn = 'house';
            state.shopOpen = true;
        }
        else if ((0, renderer_1.hitCatHouseUnlock)(p.x, p.y)) {
            state.catHouseOpen = false;
            (0, adapter_1.toast)('合出大肥猫就能解锁新品种');
        }
        else if ((0, renderer_1.hitCatHouseInteract)(p.x, p.y)) {
            (0, adapter_1.toast)('猫咪互动正在装修，先把它们养肥');
        }
        return;
    }
    if (state.talentOpen) {
        const card = (0, renderer_1.hitTalentCard)(p.x, p.y);
        if (card >= 0) {
            state.toggleTalent(config_2.TALENT_GROUPS[card].id);
            if (state.status === 'ready' && state.roster.length >= config_2.TALENT_SLOTS) {
                state.talentOpen = false;
                state.toastLine = '天赋已上阵，点「开始游戏」开局';
                state.toastLeft = 1.6;
            }
        }
        else if ((0, renderer_1.hitTalentReset)(p.x, p.y)) {
            state.roster = [];
            state.toastLine = '天赋已清空，重新挑 2 组';
            state.toastLeft = 1.4;
        }
        else if ((0, renderer_1.hitTalentClose)(p.x, p.y)) {
            state.talentOpen = false;
        }
        return;
    }
    if (state.status === 'playing') {
        if (state.mode === 'merge') {
            const idx = (0, renderer_1.hitItemButton)(p.x, p.y);
            if (idx >= 0) {
                barPress = { kind: ['settings', 'undo', 'drum'][idx] };
                return;
            }
        }
        if ((0, renderer_1.hitBarRestart)(p.x, p.y)) {
            barPress = { kind: 'restart' };
            return;
        }
        if ((0, renderer_1.hitBarHome)(p.x, p.y)) {
            barPress = { kind: 'home' };
            return;
        }
    }
    if ((0, renderer_1.hitCatChip)(p.x, p.y)) {
        state.catHouseOpen = true;
        return;
    }
    if (state.status === 'ready') {
        if ((0, renderer_1.hitReadyStart)(p.x, p.y)) {
            state.endless = false;
            state.reset();
            return;
        }
        if ((0, renderer_1.hitReadyEndless)(p.x, p.y)) {
            state.endless = true;
            state.reset();
            return;
        }
        if ((0, renderer_1.hitReadyTalents)(p.x, p.y)) {
            state.talentOpen = true;
            return;
        }
        if ((0, renderer_1.hitHomeWallet)(p.x, p.y) >= 0) {
            state.catHouseOpen = true;
            state.shopOpen = true;
            state.shopReturn = 'home';
            state.shopFilter = 'all';
            state.shopPage = 0;
        }
        if ((0, renderer_1.hitReadyCatHouse)(p.x, p.y)) {
            state.catHouseOpen = true;
            state.shopReturn = 'home';
            return;
        }
        return;
    }
    if (state.status === 'stageClear') {
        if ((0, renderer_1.hitResultShare)(p.x, p.y)) {
            (0, adapter_1.share)({ title: (0, config_1.shareTitle)(state.score, state.best, state.stage) });
        }
        else if ((0, renderer_1.hitStartButton)(p.x, p.y)) {
            state.nextStage();
        }
        return;
    }
    if (state.status === 'over') {
        if ((0, renderer_1.hitResultRevive)(p.x, p.y)) {
            if (state.revive())
                (0, adapter_1.toast)('复活成功，顶上 3 颗清掉了');
            else
                (0, adapter_1.toast)('本局已经复活过了');
        }
        else if ((0, renderer_1.hitResultHome)(p.x, p.y)) {
            state.toHome();
        }
        else if ((0, renderer_1.hitStartButton)(p.x, p.y, true)) {
            state.restart();
        }
        return;
    }
    if (state.mode === 'clear') {
        dragging = true;
        state.extendChainAt(p.x, p.y);
        return;
    }
    dragging = true;
    state.setAim(p.x);
});
(0, adapter_1.onTouchMove)((cx, cy) => {
    const p = toDesign(cx, cy);
    dbgMove++;
    if (barPress) {
        const still = barPress.kind === 'restart'
            ? (0, renderer_1.hitBarRestart)(p.x, p.y)
            : barPress.kind === 'home'
                ? (0, renderer_1.hitBarHome)(p.x, p.y)
                : (0, renderer_1.hitItemButton)(p.x, p.y) === ['settings', 'undo', 'drum'].indexOf(barPress.kind);
        if (!still)
            barPress = null;
        return;
    }
    dbgLast = `m(${Math.round(cx)},${Math.round(cy)})>d(${Math.round(p.x)},${Math.round(p.y)})`;
    if (!dragging)
        return;
    if (state.mode === 'clear') {
        state.extendChainAt(p.x, p.y);
        return;
    }
    state.setAim(p.x);
});
(0, adapter_1.onTouchEnd)((cx, cy) => {
    dbgEnd++;
    if (barPress) {
        const p = toDesign(cx, cy);
        const kind = barPress.kind;
        barPress = null;
        if (kind === 'restart') {
            state.restartStage();
        }
        else if (kind === 'home') {
            state.toHome();
        }
        else if (kind === 'settings') {
            state.pauseOpen = true;
        }
        else if (state.itemCount(kind) > 0) {
            if (kind === 'drum')
                state.useDrum();
            else if (!state.undo())
                (0, adapter_1.toast)('这一步还没落下球，撤不了');
        }
        else {
            adRefill(kind);
        }
        if (kind === 'drum' || kind === 'undo')
            state.setAim(config_1.DESIGN_WIDTH / 2);
        void p;
        return;
    }
    if (!dragging)
        return;
    dragging = false;
    if (state.mode === 'clear') {
        if (state.commitChain() > 0 && config_1.FEEDBACK.vibrate)
            (0, adapter_1.vibrate)();
        return;
    }
    if (state.shoot() && config_1.FEEDBACK.vibrate)
        (0, adapter_1.vibrate)();
});
(0, adapter_1.onShow)(() => {
    lastTs = 0;
});
const raf = typeof canvas.requestAnimationFrame === 'function'
    ? (cb) => canvas.requestAnimationFrame(cb)
    : (cb) => {
        setTimeout(() => cb(Date.now()), 16);
    };
function loop(ts) {
    const dt = lastTs === 0 ? 0.016 : Math.min((ts - lastTs) / 1000, 0.05);
    lastTs = ts;
    const ev = state.catHouseOpen || state.talentOpen || state.pauseOpen
        ? { merges: [], scoreGained: 0, gameOver: false, stageClear: false, shot: false, catReward: false, catFull: false }
        : state.update(dt);
    if (ev.merges.length > 0 && config_1.FEEDBACK.vibrate)
        (0, adapter_1.vibrate)();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(drawK, 0, 0, drawK, 0, offsetY * drawK);
    try {
        (0, renderer_1.drawBackdropBleed)(ctx, state, offsetY, drawH - offsetY - config_1.DESIGN_HEIGHT);
        (0, renderer_1.render)(ctx, state);
    }
    catch (e) {
        if (!window.__renderErr) {
            window.__renderErr = String(e);
        }
    }
    if (DEBUG_TOUCH) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = 'rgba(0,0,0,0.72)';
        ctx.fillRect(0, 0, canvas.width, 84 * info.pixelRatio);
        ctx.fillStyle = '#ffffff';
        ctx.font = `${12 * info.pixelRatio}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const lines = [
            `win ${Math.round(info.windowWidth)}x${Math.round(info.windowHeight)} dpr${info.pixelRatio} canvas ${canvas.width}x${canvas.height}`,
            `drawW ${Math.round(drawH)} offsetY ${offsetY.toFixed(1)} scale ${scale.toFixed(3)} ${state.status}`,
            `tap ${dbgStart} move ${dbgMove} end ${dbgEnd} last ${dbgLast}`,
        ];
        lines.forEach((t, i) => ctx.fillText(t, 8 * info.pixelRatio, (10 + i * 20) * info.pixelRatio));
    }
    raf(loop);
}
raf(loop);

});

__def("platform/adapter.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWindowInfo = getWindowInfo;
exports.createCanvas = createCanvas;
exports.onTouchStart = onTouchStart;
exports.onTouchMove = onTouchMove;
exports.onTouchEnd = onTouchEnd;
exports.onShow = onShow;
exports.vibrate = vibrate;
exports.storageGet = storageGet;
exports.storageSet = storageSet;
exports.share = share;
exports.enableShareMenu = enableShareMenu;
exports.getLaunchQuery = getLaunchQuery;
exports.getSavedCatPhoto = getSavedCatPhoto;
exports.pickCatPhoto = pickCatPhoto;
exports.loadImage = loadImage;
exports.toast = toast;
exports.showRewardedAd = showRewardedAd;
function getWindowInfo() {
    if (typeof wx !== 'undefined' && wx.getWindowInfo) {
        const info = wx.getWindowInfo();
        return {
            windowWidth: info.windowWidth,
            windowHeight: info.windowHeight,
            pixelRatio: info.pixelRatio || 1,
            safeTop: Math.max(20, info.safeArea ? info.safeArea.top : 20, 44),
            safeBottom: info.safeArea
                ? Math.max(0, info.windowHeight - info.safeArea.bottom)
                : 0,
        };
    }
    return { windowWidth: 375, windowHeight: 667, pixelRatio: 2, safeTop: 20, safeBottom: 0 };
}
function createCanvas() {
    return wx.createCanvas();
}
function onTouchStart(cb) {
    wx.onTouchStart((e) => {
        const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
        if (t)
            cb(t.clientX, t.clientY);
    });
}
function onTouchMove(cb) {
    wx.onTouchMove((e) => {
        const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
        if (t)
            cb(t.clientX, t.clientY);
    });
}
function onTouchEnd(cb) {
    wx.onTouchEnd((e) => {
        const t = (e.changedTouches && e.changedTouches[0]) || null;
        cb(t ? t.clientX : 0, t ? t.clientY : 0);
    });
}
function onShow(cb) {
    if (typeof wx !== 'undefined' && wx.onShow)
        wx.onShow(cb);
}
function vibrate() {
    if (typeof wx !== 'undefined' && wx.vibrateShort) {
        try {
            wx.vibrateShort({ type: 'light' });
        }
        catch (_a) {
        }
    }
}
function storageGet(key) {
    if (typeof wx === 'undefined' || !wx.getStorageSync)
        return 0;
    const v = wx.getStorageSync(key);
    return typeof v === 'number' ? v : 0;
}
function storageSet(key, value) {
    if (typeof wx === 'undefined' || !wx.setStorageSync)
        return;
    wx.setStorageSync(key, value);
}
function share(opts) {
    if (typeof wx === 'undefined' || !wx.shareAppMessage)
        return;
    wx.shareAppMessage({ title: opts.title, imageUrl: opts.imageUrl });
}
function enableShareMenu(title, imageUrl = 'assets/share.png', query = () => '') {
    if (typeof wx === 'undefined')
        return;
    if (wx.showShareMenu)
        wx.showShareMenu({ withShareTicket: true });
    if (wx.onShareAppMessage) {
        wx.onShareAppMessage(() => ({ title: title(), imageUrl, query: query() }));
    }
}
function getLaunchQuery() {
    try {
        if (typeof wx !== 'undefined' && wx.getLaunchOptionsSync) {
            return wx.getLaunchOptionsSync().query || {};
        }
    }
    catch (_a) {
    }
    return {};
}
const CAT_PHOTO_KEY = 'catPhotoPath';
function getSavedCatPhoto() {
    try {
        if (typeof wx === 'undefined' || !wx.getStorageSync)
            return '';
        const p = wx.getStorageSync(CAT_PHOTO_KEY);
        if (typeof p !== 'string' || !p)
            return '';
        if (wx.getFileSystemManager) {
            wx.getFileSystemManager().accessSync(p);
        }
        return p;
    }
    catch (_a) {
        return '';
    }
}
function pickCatPhoto() {
    return new Promise((resolve) => {
        if (typeof wx === 'undefined' || !wx.chooseMedia) {
            resolve('');
            return;
        }
        wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            sourceType: ['album', 'camera'],
            sizeType: ['compressed'],
            success: (res) => {
                const file = res.tempFiles && res.tempFiles[0];
                if (!file || !file.tempFilePath) {
                    resolve('');
                    return;
                }
                const dest = `${wx.env.USER_DATA_PATH}/cat_photo.jpg`;
                try {
                    wx.getFileSystemManager().copyFileSync(file.tempFilePath, dest);
                    wx.setStorageSync(CAT_PHOTO_KEY, dest);
                    resolve(dest);
                }
                catch (_a) {
                    resolve(file.tempFilePath);
                }
            },
            fail: () => resolve(''),
        });
    });
}
function loadImage(src) {
    return new Promise((resolve) => {
        try {
            const img = typeof wx !== 'undefined' && wx.createImage ? wx.createImage() : new globalThis.Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
        }
        catch (_a) {
            resolve(null);
        }
    });
}
function toast(title) {
    if (typeof wx === 'undefined' || !wx.showToast)
        return;
    wx.showToast({ title, icon: 'none' });
}
function showRewardedAd(adUnitId) {
    return new Promise((resolve) => {
        if (typeof wx === 'undefined' || !wx.createRewardedVideoAd || !adUnitId) {
            resolve(false);
            return;
        }
        const ad = wx.createRewardedVideoAd({ adUnitId });
        const onClose = (res) => {
            ad.offClose(onClose);
            resolve(!!(res && res.isEnded));
        };
        ad.onClose(onClose);
        ad.show().catch(() => {
            ad.load()
                .then(() => ad.show())
                .catch(() => resolve(false));
        });
    });
}

});

__def("render/assetSlots.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SLOTS = void 0;
const P = (n) => ({ l: n, t: n, r: n, b: n });
exports.SLOTS = [
    {
        key: 'card_score', group: 'game', use: '得分卡底板（当前得分/分数/历史最高）',
        w: 190, h: 74, slack: '宽高双向拉伸',
        ins: { l: 84, t: 84, r: 84, b: 84 }, pad: { l: 14, t: 12, r: 14, b: 12 },
        states: ['default'],
    },
    {
        key: 'card_next', group: 'game', use: '「下一只」卡底板',
        w: 66, h: 74, slack: '高拉伸',
        ins: { l: 72, t: 78, r: 72, b: 78 }, pad: { l: 6, t: 6, r: 6, b: 6 },
        states: ['default'],
    },
    {
        key: 'btn_square', group: 'game', use: '右上暂停/设置方钮底板',
        w: 52, h: 30, slack: '不拉伸（定尺）',
        ins: P(24), pad: { l: 8, t: 4, r: 8, b: 4 },
        states: ['default', 'pressed'],
    },
    {
        key: 'icon_pause', group: 'game', use: '暂停图标',
        w: 18, h: 18, slack: '定尺', states: ['default', 'pressed'],
    },
    {
        key: 'icon_gear', group: 'game', use: '设置图标',
        w: 18, h: 18, slack: '定尺', states: ['default', 'pressed', 'off'],
    },
    {
        key: 'slot_item', group: 'game', use: '右侧道具槽（震动/回退/滚筒/重开/主页共用）',
        w: 46, h: 46, slack: '定尺',
        ins: P(36), pad: P(6),
        states: ['usable', 'empty', 'pressed', 'selected'],
    },
    {
        key: 'icon_vibrate', group: 'game', use: '震动图标', w: 26, h: 26, slack: '定尺',
        states: ['default', 'active'],
    },
    {
        key: 'icon_undo', group: 'game', use: '回退图标', w: 26, h: 26, slack: '定尺',
        states: ['default', 'active'],
    },
    {
        key: 'icon_drum', group: 'game', use: '滚筒图标', w: 26, h: 26, slack: '定尺',
        states: ['default', 'active'],
    },
    {
        key: 'icon_restart', group: 'game', use: '重开图标', w: 26, h: 26, slack: '定尺',
        states: ['default', 'active'],
    },
    {
        key: 'icon_home', group: 'game', use: '主页图标', w: 26, h: 26, slack: '定尺',
        states: ['default', 'active'],
    },
    {
        key: 'badge_count', group: 'game', use: '道具剩余次数角标底（数字我们自己写）',
        w: 16, h: 16, slack: '定尺', ins: P(18),
        states: ['normal', 'zero'],
    },
    {
        key: 'jar_body', group: 'game', use: '玻璃罐整只（含罐口、内壁暗边、底部反光）',
        w: 326, h: 490, slack: '不拉伸（1:1 铺）',
        states: ['default'],
    },
    {
        key: 'danger_bell', group: 'game', use: '警戒线两端铃铛',
        w: 12, h: 14, slack: '定尺', states: ['idle', 'alert'],
    },
    {
        key: 'card_evo', group: 'game', use: '猫咪进化链底卡',
        w: 351, h: 52, slack: '宽拉伸',
        ins: { l: 54, t: 42, r: 54, b: 42 }, pad: { l: 10, t: 4, r: 10, b: 4 },
        states: ['default'],
    },
    {
        key: 'strip_talent', group: 'game', use: '天赋激活条底（一整条）',
        w: 351, h: 16, slack: '宽拉伸',
        ins: { l: 24, t: 0, r: 24, b: 0 },
        states: ['empty', 'active'],
    },
    {
        key: 'word_combo', group: 'game', use: 'COMBO 艺术字（含 ! 和 x 数字位置由我们叠）',
        w: 132, h: 54, slack: '定尺', states: ['x2', 'x3', 'x5'],
    },
    {
        key: 'word_plus', group: 'game', use: '「+150」飘字底（数字我们写，只给描边底/星点）',
        w: 64, h: 26, slack: '定尺', states: ['default'],
    },
    {
        key: 'btn_back', group: 'house', use: '左上返回圆钮',
        w: 38, h: 38, slack: '定尺', ins: P(30), states: ['default', 'pressed'],
    },
    {
        key: 'word_house_title', group: 'house', use: '「猫舍收藏」手写字标（不含 (14/30)，数字我们写）',
        w: 168, h: 40, slack: '定尺', states: ['default'],
    },
    {
        key: 'pill_tab', group: 'house', use: '筛选胶囊底板（全部/普通系/甜品系/花草系共用）',
        w: 78, h: 28, slack: '宽拉伸',
        ins: { l: 42, t: 24, r: 42, b: 24 }, pad: { l: 10, t: 2, r: 10, b: 2 },
        states: ['off', 'on'],
    },
    {
        key: 'card_cat', group: 'house', use: '猫舍卡片底（已收集态）',
        w: 104, h: 88, slack: '高拉伸',
        ins: { l: 36, t: 36, r: 36, b: 36 }, pad: { l: 6, t: 6, r: 6, b: 6 },
        states: ['owned', 'full', 'locked', 'pressed'],
    },
    {
        key: 'tag_state', group: 'house', use: '卡片右上角状态标签底（「已收集/已集满/未解锁」文字我们写）',
        w: 44, h: 13, slack: '宽拉伸',
        ins: { l: 15, t: 15, r: 15, b: 15 },
        states: ['owned', 'full', 'locked'],
    },
    {
        key: 'btn_nav', group: 'house', use: '翻页箭头底',
        w: 30, h: 26, slack: '定尺', states: ['on', 'off'],
    },
    {
        key: 'btn_primary', group: 'house', use: '主按钮底（合成去解锁 / 下一关 / 继续游戏同款）',
        w: 150, h: 34, slack: '宽拉伸',
        ins: { l: 51, t: 36, r: 51, b: 36 }, pad: { l: 14, t: 2, r: 14, b: 2 },
        states: ['default', 'pressed', 'disabled'],
    },
    {
        key: 'btn_secondary', group: 'house', use: '次按钮底（猫咪互动 / 收起 / 重开本关 / 返回主页同款白胶囊）',
        w: 150, h: 34, slack: '宽拉伸',
        ins: { l: 51, t: 36, r: 51, b: 36 }, pad: { l: 14, t: 2, r: 14, b: 2 },
        states: ['default', 'pressed', 'disabled'],
    },
    {
        key: 'bar_progress', group: 'house', use: '收集进度条（底 + 填充分开给）',
        w: 240, h: 12, slack: '宽拉伸',
        ins: { l: 18, t: 18, r: 18, b: 18 },
        states: ['track', 'fill'],
    },
    {
        key: 'ribbon_gold', group: 'result', use: '金色缎带（含左右折角与双行文字位）',
        w: 375, h: 90, slack: '不拉伸（1:1 铺）', states: ['win', 'over'],
    },
    {
        key: 'panel_ear', group: 'result', use: '猫耳面板底（含两只猫耳，内容区留空）',
        w: 327, h: 400, slack: '高拉伸',
        ins: { l: 96, t: 200, r: 96, b: 126 }, pad: { l: 20, t: 68, r: 20, b: 26 },
        states: ['default'],
    },
    {
        key: 'star', group: 'result', use: '星级（过关三颗）',
        w: 42, h: 42, slack: '定尺', states: ['on', 'off'],
    },
    {
        key: 'card_reward', group: 'result', use: '奖励卡底（三格）',
        w: 291, h: 94, slack: '宽高双向拉伸',
        ins: { l: 42, t: 42, r: 42, b: 42 }, pad: { l: 10, t: 8, r: 10, b: 8 },
        states: ['default'],
    },
    {
        key: 'icon_reward_star', group: 'result', use: '奖励格图标：星（本关得分）',
        w: 18, h: 18, slack: '定尺', states: ['default'],
    },
    {
        key: 'icon_reward_cat', group: 'result', use: '奖励格图标：猫脸（小猫 +1）',
        w: 18, h: 18, slack: '定尺', states: ['default'],
    },
    {
        key: 'deco_victory_cat', group: 'result', use: '过关页缎带下的举奖杯橘猫 + 左右两只小猫',
        w: 230, h: 138, slack: '定尺', states: ['default'],
    },
    {
        key: 'icon_coin', group: 'result', use: '奖励格图标：金币堆',
        w: 18, h: 18, slack: '定尺', states: ['default'],
    },
    {
        key: 'icon_fish', group: 'result', use: '奖励格图标：小鱼干',
        w: 18, h: 18, slack: '定尺', states: ['default'],
    },
    {
        key: 'deco_panel_cat', group: 'result', use: '过关页面板左下探头小猫',
        w: 72, h: 70, slack: '定尺', states: ['default'],
    },
    {
        key: 'icon_reward_flag', group: 'result', use: '奖励格图标：旗（下一关目标）',
        w: 18, h: 18, slack: '定尺', states: ['default'],
    },
    {
        key: 'pill_unlock', group: 'result', use: '「解锁新猫咪」行底',
        w: 291, h: 44, slack: '宽拉伸',
        ins: { l: 66, t: 66, r: 66, b: 66 }, pad: { l: 16, t: 2, r: 16, b: 2 },
        states: ['default'],
    },
    {
        key: 'btn_share', group: 'result', use: '粉色分享按钮底（分享喜悦）',
        w: 84, h: 48, slack: '宽拉伸',
        ins: { l: 72, t: 72, r: 72, b: 72 }, pad: { l: 10, t: 2, r: 10, b: 2 },
        states: ['default', 'pressed'],
    },
    {
        key: 'band_top', group: 'result', use: '失败页顶部金色标题带（「满员啦！」底）',
        w: 323, h: 54, slack: '宽拉伸',
        ins: { l: 78, t: 78, r: 78, b: 78 }, pad: { l: 16, t: 2, r: 80, b: 2 },
        states: ['over'],
    },
    {
        key: 'bg_game', group: 'common', use: '游戏页整页背景（奶油粉渐变 + 爪印 + 四角糖果）',
        w: 375, h: 667, slack: '不拉伸（1:1 铺）', states: ['default'],
    },
    {
        key: 'bg_house', group: 'house', use: '猫舍整页背景',
        w: 375, h: 667, slack: '不拉伸（1:1 铺）', states: ['default'],
    },
    {
        key: 'deco_confetti', group: 'result', use: '过关页撒花装饰（左右各一组，可整张透明铺）',
        w: 375, h: 180, slack: '不拉伸（1:1 铺）', states: ['default'],
    },
];

});

__def("render/nineslice.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nineSlice = nineSlice;
function nineSlice(ctx, img, x, y, w, h, ins, k = 1 / 3) {
    const sw = img.width || 0;
    const sh = img.height || 0;
    if (!sw || !sh)
        return false;
    try {
        return nineSliceInner(ctx, img, x, y, w, h, ins, sw, sh, k);
    }
    catch (e) {
        return false;
    }
}
function nineSliceInner(ctx, img, x, y, w, h, ins, sw, sh, k) {
    const L = ins.l * k;
    const T = ins.t * k;
    const R = ins.r * k;
    const B = ins.b * k;
    const dw = w - L - R;
    const dh = h - T - B;
    const swm = sw - ins.l - ins.r;
    const shm = sh - ins.t - ins.b;
    if (dw <= 0 || dh <= 0 || swm <= 0 || shm <= 0) {
        ctx.drawImage(img, x, y, w, h);
        return true;
    }
    const sx3 = [0, ins.l, sw - ins.r];
    const sy3 = [0, ins.t, sh - ins.b];
    const sW3 = [ins.l, swm, ins.r];
    const sH3 = [ins.t, shm, ins.b];
    const dx3 = [x, x + L, x + w - R];
    const dy3 = [y, y + T, y + h - B];
    const dW3 = [L, dw, R];
    const dH3 = [T, dh, B];
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (sW3[c] <= 0 || sH3[r] <= 0)
                continue;
            ctx.drawImage(img, sx3[c], sy3[r], sW3[c], sH3[r], dx3[c], dy3[r], dW3[c], dH3[r]);
        }
    }
    return true;
}

});

__def("render/renderer.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TALENT_PANEL = exports.SIDE_BAR = exports.RESULT_OVER = exports.RESULT_VICTORY = exports.hitCatHouseShop = exports.SHOP_TABS = exports.SHOP_CELLS = exports.SHOP_LAYOUT = exports.hitCatHouseNext = exports.hitCatHousePrev = exports.hitCatHouseUnlock = exports.hitCatHouseInteract = exports.hitCatHouseBack = exports.CAT_HOUSE_PAGES = exports.CATS_PER_PAGE = exports.CAT_HOUSE_LAYOUT = exports.HOME_WALLET = exports.HOME_DECO = exports.HOME = exports.READY_TALENT = exports.CAT_HOUSE_ENTRY = exports.PAUSE_PANEL = exports.TALENT_STRIP = exports.EVO = exports.JAR = exports.HUD_BTNS = exports.HUD_CARDS = void 0;
exports.uiArt = uiArt;
exports.drawSlot = drawSlot;
exports.drawBackdropBleed = drawBackdropBleed;
exports.hitHudBtn = hitHudBtn;
exports.hitPauseBtn = hitPauseBtn;
exports.hitCatChip = hitCatChip;
exports.render = render;
exports.hitReadyTalents = hitReadyTalents;
exports.hitReadyCatHouse = hitReadyCatHouse;
exports.hitHomeWallet = hitHomeWallet;
exports.hitReadyEndless = hitReadyEndless;
exports.hitReadyStart = hitReadyStart;
exports.catKindIndices = catKindIndices;
exports.catHousePages = catHousePages;
exports.catTabRects = catTabRects;
exports.hitCatHouseClose = hitCatHouseClose;
exports.hitCatHouseCell = hitCatHouseCell;
exports.hitCatTab = hitCatTab;
exports.shopTabRects = shopTabRects;
exports.shopCellRect = shopCellRect;
exports.hitShopTab = hitShopTab;
exports.hitShopCell = hitShopCell;
exports.hitShopClose = hitShopClose;
exports.shopPages = shopPages;
exports.hitStartButton = hitStartButton;
exports.hitResultShare = hitResultShare;
exports.hitResultRevive = hitResultRevive;
exports.hitResultHome = hitResultHome;
exports.hitItemButton = hitItemButton;
exports.hitBarRestart = hitBarRestart;
exports.hitBarHome = hitBarHome;
exports.hitTalentCard = hitTalentCard;
exports.hitTalentClose = hitTalentClose;
exports.hitTalentReset = hitTalentReset;
const config_1 = require("../config");
const state_1 = require("../core/state");
const nineslice_1 = require("./nineslice");
const assetSlots_1 = require("./assetSlots");
const SLOT_MAP = {};
for (const it of assetSlots_1.SLOTS)
    SLOT_MAP[it.key] = it;
function uiArt(s, key, state) {
    if (state) {
        const st = s.uiImages[`${key}@${state}`];
        if (st)
            return st;
    }
    return s.uiImages[key] || undefined;
}
function drawSlot(ctx, s, key, x, y, w, h, state) {
    const img = uiArt(s, key, state);
    if (!img)
        return false;
    const slot = SLOT_MAP[key];
    const ins = (slot === null || slot === void 0 ? void 0 : slot.ins) || { l: 0, t: 0, r: 0, b: 0 };
    try {
        return (0, nineslice_1.nineSlice)(ctx, img, x, y, w, h, ins);
    }
    catch (e) {
        return false;
    }
}
function drawBall(ctx, x, y, r, color, alpha = 1, angle = 0, art) {
    ctx.save();
    ctx.globalAlpha = alpha;
    if (art) {
        try {
            ctx.drawImage(art, x - r, y - r, r * 2, r * 2);
            ctx.restore();
            return;
        }
        catch (e) {
        }
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.35, color);
    g.addColorStop(1, color);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - r * 0.32, y - r * 0.36, r * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fill();
    if (r > 12) {
        ctx.strokeStyle = 'rgba(0,0,0,0.10)';
        ctx.lineWidth = Math.max(1.2, r * 0.08);
        ctx.lineCap = 'round';
        for (let k = 0; k < 2; k++) {
            const base = angle + k * Math.PI;
            ctx.beginPath();
            ctx.arc(x, y, r * 0.62, base, base + 0.9);
            ctx.stroke();
        }
    }
    ctx.restore();
}
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
exports.HUD_CARDS = {
    score: { x: 10, y: 8, w: 184, h: 74 },
    next: { x: 200, y: 8, w: 74, h: 74 },
    stage: { x: 200, y: 8, w: 74, h: 74 },
};
exports.HUD_BTNS = {
    pause: { x: 286, y: 8, w: 40, h: 33 },
    settings: { x: 286, y: 47, w: 40, h: 33 },
};
exports.JAR = { x: 10, y: 96, w: 326, h: 490, r: 26 };
exports.EVO = { x: 12, y: 592, w: 351, h: 52 };
exports.TALENT_STRIP = { x: 12, y: 646, w: 351, h: 18 };
function panel(ctx, x, y, w, h, r, fill = 'rgba(255,252,249,0.94)') {
    ctx.save();
    ctx.shadowColor = 'rgba(198,142,124,0.22)';
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 3;
    roundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, x, y, w, h, r);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
}
function drawPaw(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy + r * 0.42);
    ctx.scale(0.82, 0.68);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.restore();
    ctx.fill();
    for (const [dx, dy] of [
        [-0.72, -0.3],
        [-0.25, -0.72],
        [0.25, -0.72],
        [0.72, -0.3],
    ]) {
        ctx.beginPath();
        ctx.arc(cx + dx * r, cy + dy * r, r * 0.27, 0, Math.PI * 2);
        ctx.fill();
    }
}
function drawBackdropBleed(ctx, s, topBleed, bottomBleed) {
    if (topBleed <= 0 && bottomBleed <= 0)
        return;
    const bg = s.uiImages.bg_game;
    if (bg) {
        const iw = bg.width;
        const ih = bg.height;
        const srcH = Math.max(1, Math.round(ih * 0.01));
        if (topBleed > 0) {
            ctx.drawImage(bg, 0, 0, iw, srcH, 0, -topBleed - 1, config_1.DESIGN_WIDTH, topBleed + 1);
        }
        if (bottomBleed > 0) {
            ctx.drawImage(bg, 0, ih - srcH, iw, srcH, 0, config_1.DESIGN_HEIGHT, config_1.DESIGN_WIDTH, bottomBleed + 1);
        }
        return;
    }
    if (topBleed > 0) {
        ctx.fillStyle = '#FFF7F2';
        ctx.fillRect(0, -topBleed - 1, config_1.DESIGN_WIDTH, topBleed + 1);
    }
    if (bottomBleed > 0) {
        ctx.fillStyle = '#FFE3E6';
        ctx.fillRect(0, config_1.DESIGN_HEIGHT, config_1.DESIGN_WIDTH, bottomBleed + 1);
    }
}
function drawBackdrop(ctx, s) {
    const bgImg = s ? s.uiImages.bg_game : undefined;
    if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
        return;
    }
    const bg = ctx.createLinearGradient(0, 0, 0, config_1.DESIGN_HEIGHT);
    bg.addColorStop(0, '#FFF7F2');
    bg.addColorStop(0.45, '#FFEFEA');
    bg.addColorStop(1, '#FFE3E6');
    ctx.fillStyle = bg;
    ctx.fillRect(-10, -10, config_1.DESIGN_WIDTH + 20, config_1.DESIGN_HEIGHT + 20);
    ctx.save();
    ctx.fillStyle = 'rgba(206,150,136,0.10)';
    const paws = [
        [30, 150, 8],
        [336, 132, 7],
        [24, 320, 7],
        [348, 350, 8],
        [40, 470, 6],
        [330, 466, 7],
        [186, 60, 6],
        [96, 656, 6],
        [286, 656, 6],
    ];
    for (const [x, y, r] of paws)
        drawPaw(ctx, x, y, r);
    ctx.restore();
    const candy = (cx, cy, rad, c1, c2) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fillStyle = c1;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = c2;
        ctx.fill();
        ctx.restore();
    };
    ctx.save();
    ctx.globalAlpha = 0.55;
    candy(16, 24, 9, '#FFD9C7', '#FFB7A0');
    candy(358, 620, 8, '#F6D6E4', '#EBB6CE');
    candy(352, 96, 7, '#FFE9AE', '#FFD47E');
    ctx.restore();
}
function drawJar(ctx, s) {
    const J = exports.JAR;
    if (drawSlot(ctx, s, 'jar_body', J.x, J.y, J.w, J.h)) {
        drawJarCat(ctx, s);
        return;
    }
    ctx.save();
    roundRect(ctx, J.x, J.y, J.w, J.h, J.r);
    const g = ctx.createLinearGradient(0, J.y, 0, J.y + J.h);
    g.addColorStop(0, 'rgba(255,255,255,0.62)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.28)');
    g.addColorStop(1, 'rgba(255,241,238,0.62)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.96)';
    ctx.lineWidth = 3;
    ctx.stroke();
    roundRect(ctx, J.x + 4.5, J.y + 4.5, J.w - 9, J.h - 9, J.r - 4);
    ctx.strokeStyle = 'rgba(238,186,176,0.30)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
    drawJarCat(ctx, s);
}
function drawJarCat(ctx, s) {
    const J = exports.JAR;
    const cx = J.x + 32;
    const cy = J.y + 4;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 16.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,253,250,0.98)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    drawBall(ctx, cx, cy, 15, config_1.LEVELS[0].color, 1, 0, s.ballImage(1));
}
function panelA(ctx, s, key, x, y, w, h, r, fill = 'rgba(255,252,249,0.94)', state) {
    if (drawSlot(ctx, s, key, x, y, w, h, state))
        return;
    panel(ctx, x, y, w, h, r, fill);
}
function drawHud(ctx, s) {
    if (s.mode === 'clear') {
        drawClearHud(ctx, s);
        return;
    }
    const mute = 'rgba(91,75,72,0.52)';
    const accent = '#E8642F';
    const S = exports.HUD_CARDS.score;
    const N = exports.HUD_CARDS.next;
    ctx.textBaseline = 'alphabetic';
    panelA(ctx, s, 'card_score', S.x, S.y, S.w, S.h, 18);
    ctx.textAlign = 'left';
    ctx.fillStyle = mute;
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText('当前得分', S.x + 14, S.y + 18);
    ctx.fillStyle = accent;
    const scoreTxt = String(s.score);
    const scoreSize = scoreTxt.length >= 5 ? 22 : scoreTxt.length === 4 ? 25 : 29;
    ctx.font = `bold ${scoreSize}px -apple-system, sans-serif`;
    ctx.fillText(scoreTxt, S.x + 14, S.y + 48);
    ctx.fillStyle = 'rgba(91,75,72,0.42)';
    ctx.font = '8.5px -apple-system, sans-serif';
    ctx.fillText(s.endless ? `无尽最高 ${s.endlessBest}` : `历史最高 ${s.best}`, S.x + 14, S.y + 63);
    const ratio = Math.max(0, Math.min(1, s.stageProgress / Math.max(1, s.target)));
    const cx = S.x + S.w - 27;
    const cy = S.y + 46;
    const ringR = 14;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(232,100,47,0.14)';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    if (ratio > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.strokeStyle = '#F0873C';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.stroke();
    }
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(91,75,72,0.62)';
    ctx.font = 'bold 9px -apple-system, sans-serif';
    ctx.fillText(s.endless ? '无尽' : `第${s.stage}关`, cx, cy + 3);
    panelA(ctx, s, 'card_next', N.x, N.y, N.w, N.h, 16);
    const preview = s.previewLevels;
    ctx.textAlign = 'center';
    ctx.fillStyle = mute;
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText('下一只', N.x + N.w / 2, N.y + 16);
    if (preview.length > 0) {
        drawBall(ctx, N.x + N.w / 2, N.y + 44, 13.5, config_1.LEVELS[Math.min(preview[0], config_1.MAX_LEVEL)].color, 1, 0, s.ballImage(preview[0]));
    }
    if (preview.length > 1) {
        drawBall(ctx, N.x + N.w - 15, N.y + N.h - 16, 7, config_1.LEVELS[Math.min(preview[1], config_1.MAX_LEVEL)].color, 0.9, 0, s.ballImage(preview[1]));
    }
    drawSquareBtn(ctx, s, exports.HUD_BTNS.pause, 'pause');
    drawSquareBtn(ctx, s, exports.HUD_BTNS.settings, 'settings', config_1.FEEDBACK.vibrate);
    drawCatHouseEntry(ctx, s);
}
function drawSquareBtn(ctx, s, R, kind, on = true) {
    panelA(ctx, s, 'btn_square', R.x, R.y, R.w, R.h, 11);
    const cx = R.x + R.w / 2;
    const cy = R.y + R.h / 2;
    ctx.save();
    ctx.strokeStyle = on ? '#8A6A52' : 'rgba(138,106,82,0.42)';
    ctx.fillStyle = on ? '#8A6A52' : 'rgba(138,106,82,0.42)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    if (kind === 'pause') {
        ctx.beginPath();
        ctx.moveTo(cx - 5, cy - 6);
        ctx.lineTo(cx - 5, cy + 6);
        ctx.moveTo(cx + 5, cy - 6);
        ctx.lineTo(cx + 5, cy + 6);
        ctx.stroke();
    }
    else {
        for (let i = -1; i <= 1; i++) {
            const y = cy + i * 6;
            ctx.beginPath();
            ctx.moveTo(cx - 7, y);
            ctx.lineTo(cx + 7, y);
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + (i === 0 ? 3 : -3), y, 2.4, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.restore();
}
function hitHudBtn(x, y) {
    for (const k of ['pause', 'settings']) {
        const R = exports.HUD_BTNS[k];
        if (x >= R.x && x <= R.x + R.w && y >= R.y && y <= R.y + R.h)
            return k;
    }
    return '';
}
exports.PAUSE_PANEL = {
    panel: { x: 46, y: 168, w: 283, h: 344 },
    resume: { x: 74, y: 288, w: 227, h: 48 },
    restart: { x: 74, y: 348, w: 227, h: 44 },
    home: { x: 74, y: 400, w: 227, h: 44 },
    vibrate: { x: 74, y: 452, w: 227, h: 30 },
};
function drawPauseOverlay(ctx, s) {
    ctx.save();
    ctx.fillStyle = 'rgba(70,48,40,0.42)';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    ctx.restore();
    const P = exports.PAUSE_PANEL.panel;
    if (drawPanelEar(ctx, s, P.x, P.y, P.w, P.h)) {
    }
    else {
        panel(ctx, P.x, P.y, P.w, P.h, 22);
    }
    if (!uiArt(s, 'panel_ear')) {
        ctx.save();
        ctx.fillStyle = 'rgba(255,252,249,0.98)';
        for (const dx of [-46, 46]) {
            ctx.beginPath();
            ctx.moveTo(config_1.DESIGN_WIDTH / 2 + dx - 26, P.y + 8);
            ctx.lineTo(config_1.DESIGN_WIDTH / 2 + dx + 26, P.y + 8);
            ctx.lineTo(config_1.DESIGN_WIDTH / 2 + dx, P.y - 30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#E8642F';
    ctx.font = 'bold 21px -apple-system, sans-serif';
    ctx.fillText('暂停中', config_1.DESIGN_WIDTH / 2, P.y + 72);
    ctx.fillStyle = 'rgba(91,75,72,0.5)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(`第 ${s.stage} 关 · 当前 ${s.score} 分`, config_1.DESIGN_WIDTH / 2, P.y + 92);
    const btn = (r, label, primary) => {
        ctx.save();
        roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2);
        ctx.fillStyle = primary ? '#F0873C' : 'rgba(255,252,249,0.98)';
        ctx.fill();
        if (!primary) {
            ctx.strokeStyle = 'rgba(233,186,160,0.9)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = primary ? '#ffffff' : '#8A6A52';
        ctx.font = `bold ${primary ? 15 : 13}px -apple-system, sans-serif`;
        ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
        ctx.restore();
    };
    btn(exports.PAUSE_PANEL.resume, '继续游戏', true);
    btn(exports.PAUSE_PANEL.restart, '重开本关', false);
    btn(exports.PAUSE_PANEL.home, '返回主页', false);
    const VB = exports.PAUSE_PANEL.vibrate;
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(91,75,72,0.6)';
    ctx.font = '12px -apple-system, sans-serif';
    ctx.fillText('震动反馈', VB.x + 6, VB.y + VB.h / 2);
    const swW = 44;
    const swH = 22;
    const swX = VB.x + VB.w - swW - 4;
    const swY = VB.y + (VB.h - swH) / 2;
    const on = config_1.FEEDBACK.vibrate;
    roundRect(ctx, swX, swY, swW, swH, swH / 2);
    ctx.fillStyle = on ? '#F0873C' : 'rgba(91,75,72,0.18)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(on ? swX + swW - swH / 2 : swX + swH / 2, swY + swH / 2, swH / 2 - 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDFA';
    ctx.fill();
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(91,75,72,0.45)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(on ? '开' : '关', swX - 8, VB.y + VB.h / 2);
    ctx.restore();
}
function hitPauseBtn(x, y) {
    const P = exports.PAUSE_PANEL;
    for (const k of ['resume', 'restart', 'home', 'vibrate']) {
        const R = P[k];
        if (x >= R.x && x <= R.x + R.w && y >= R.y && y <= R.y + R.h)
            return k;
    }
    return '';
}
function drawClearHud(ctx, s) {
    const ink = '#5B4B48';
    const mute = 'rgba(91,75,72,0.52)';
    const S = exports.HUD_CARDS.score;
    const N = exports.HUD_CARDS.next;
    const G = exports.HUD_CARDS.stage;
    ctx.textBaseline = 'alphabetic';
    panel(ctx, S.x, S.y, S.w, S.h, 18);
    ctx.textAlign = 'left';
    ctx.fillStyle = mute;
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText('当前得分', S.x + 13, S.y + 17);
    ctx.fillStyle = '#E8642F';
    ctx.font = 'bold 25px -apple-system, sans-serif';
    ctx.fillText(String(s.score), S.x + 13, S.y + 43);
    ctx.fillStyle = 'rgba(91,75,72,0.42)';
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText(`历史最高 ${s.best}`, S.x + 13, S.y + 56);
    const t = Math.ceil(s.clearTimeLeft);
    const urgent = s.clearTimeLeft <= 10;
    panel(ctx, N.x, N.y, N.w, N.h, 16);
    ctx.textAlign = 'center';
    ctx.fillStyle = urgent ? '#EF4444' : mute;
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText('倒计时', N.x + N.w / 2, N.y + 15);
    ctx.fillStyle = urgent ? '#EF4444' : ink;
    ctx.font = 'bold 22px -apple-system, sans-serif';
    ctx.fillText(String(t), N.x + N.w / 2, N.y + 37);
    const bw = N.w - 22;
    ctx.fillStyle = 'rgba(91,75,72,0.12)';
    roundRect(ctx, N.x + 11, N.y + 45, bw, 5, 3);
    ctx.fill();
    const tr = Math.max(0, Math.min(1, s.clearTimeLeft / config_1.CLEAR.durationSec));
    if (tr > 0) {
        roundRect(ctx, N.x + 11, N.y + 45, bw * tr, 5, 3);
        ctx.fillStyle = urgent ? '#EF4444' : '#F0873C';
        ctx.fill();
    }
    panel(ctx, G.x, G.y, G.w, G.h, 16);
    ctx.textAlign = 'left';
    ctx.fillStyle = mute;
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(`第 ${s.stage} 关`, G.x + 11, G.y + 17);
    const hit = s.clearScore >= s.clearTarget;
    ctx.fillStyle = hit ? '#16A34A' : ink;
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.fillText(`${s.clearScore}/${s.clearTarget}`, G.x + 11, G.y + 37);
    ctx.fillStyle = 'rgba(91,75,72,0.5)';
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText(`剩 ${s.clearRemaining} 颗`, G.x + 11, G.y + 51);
    drawCatHouseEntry(ctx, s);
}
function drawEvolutionChain(ctx, s) {
    const E = exports.EVO;
    panelA(ctx, s, 'card_evo', E.x, E.y, E.w, E.h, 15, 'rgba(255,252,249,0.90)');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(122,90,70,0.6)';
    ctx.font = '8.5px -apple-system, sans-serif';
    ctx.fillText('猫咪进化链', E.x + E.w / 2, E.y + 11);
    const n = config_1.MAX_LEVEL;
    const step = (E.w - 26) / (n - 1);
    const y = E.y + 33;
    for (let i = 0; i < n; i++) {
        const lv = i + 1;
        const x = E.x + 13 + i * step;
        const rv = 10.5 + (i / (n - 1)) * 5;
        drawBall(ctx, x, y, rv, config_1.LEVELS[lv].color, 1, 0, s.ballImage(lv));
        if (lv < config_1.MAX_LEVEL) {
            ctx.fillStyle = 'rgba(91,75,72,0.22)';
            ctx.font = '8px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('›', x + step / 2, y + 1);
            ctx.textAlign = 'left';
        }
    }
}
function drawTalentStrip(ctx, s) {
    const T = exports.TALENT_STRIP;
    const names = s.roster
        .map((id) => config_1.TALENT_GROUPS.find((g) => g.id === id))
        .filter(Boolean)
        .map((g) => g.short);
    const text = names.length > 0 ? `天赋激活：${names.join(' · ')}` : '未带天赋，去选两个加成';
    ctx.save();
    if (!drawSlot(ctx, s, 'strip_talent', T.x, T.y, T.w, T.h, names.length > 0 ? 'active' : 'empty')) {
        roundRect(ctx, T.x, T.y, T.w, T.h, T.h / 2);
        ctx.fillStyle = 'rgba(255,252,249,0.78)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(91,75,72,0.55)';
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText(text, T.x + T.w / 2, T.y + T.h / 2 + 1);
    ctx.restore();
}
exports.CAT_HOUSE_ENTRY = { w: 84, h: 24, x: 252, y: 90, iconR: 8 };
function drawCatHouseEntry(ctx, s) {
    const E = exports.CAT_HOUSE_ENTRY;
    ctx.save();
    ctx.save();
    ctx.shadowColor = 'rgba(198,142,124,0.22)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    roundRect(ctx, E.x, E.y, E.w, E.h, E.h / 2);
    ctx.fillStyle = 'rgba(255,252,249,0.96)';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, E.x, E.y, E.w, E.h, E.h / 2);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.stroke();
    drawCatChip(ctx, E.x + 14, E.y + E.h / 2, E.iconR, s);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(91,75,72,0.72)';
    ctx.font = 'bold 10px -apple-system, sans-serif';
    ctx.fillText(`猫舍 ${s.cats}/${s.catCap}`, E.x + 26, E.y + E.h / 2 + 1);
    ctx.restore();
}
function hitCatChip(x, y) {
    const E = exports.CAT_HOUSE_ENTRY;
    return x >= E.x - 6 && x <= E.x + E.w + 6 && y >= E.y - 8 && y <= E.y + E.h + 8;
}
function drawCatChip(ctx, cx, cy, r, s) {
    ctx.save();
    if (s.catFlash > 0) {
        ctx.globalAlpha = Math.min(1, s.catFlash) * 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
        ctx.fillStyle = '#FB923C';
        ctx.fill();
        ctx.globalAlpha = 1;
    }
    const img = s.catImages[s.catVariant % config_1.CAT_KINDS.length];
    if (img) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
        ctx.restore();
    }
    else {
        const c = config_1.CAT_KINDS[s.catVariant % config_1.CAT_KINDS.length];
        ctx.fillStyle = c.ear;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.9, cy - r * 0.45);
        ctx.lineTo(cx - r * 0.62, cy - r * 1.15);
        ctx.lineTo(cx - r * 0.12, cy - r * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + r * 0.9, cy - r * 0.45);
        ctx.lineTo(cx + r * 0.62, cy - r * 1.15);
        ctx.lineTo(cx + r * 0.12, cy - r * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = c.body;
        ctx.fill();
        ctx.fillStyle = '#5B4B48';
        ctx.beginPath();
        ctx.arc(cx - r * 0.34, cy - r * 0.1, r * 0.12, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.34, cy - r * 0.1, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.3, r * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(120,70,60,0.55)';
        ctx.fill();
    }
    ctx.restore();
}
function render(ctx, s) {
    ctx.save();
    if (s.shake > 0) {
        const k = s.shake * 3;
        ctx.translate((Math.random() - 0.5) * k, (Math.random() - 0.5) * k);
    }
    drawBackdrop(ctx, s);
    const groundY = state_1.WORLD.groundY;
    drawJar(ctx, s);
    const dangerY = config_1.RULES.dangerLineY;
    if (s.mode !== 'clear') {
        const dangerAlpha = s.dangerTimer > 0 ? 0.6 : 0.24;
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = `rgba(239,68,68,${dangerAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(exports.JAR.x + 14, dangerY);
        ctx.lineTo(exports.JAR.x + exports.JAR.w - 14, dangerY);
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '9px -apple-system, sans-serif';
        const label = '警戒线';
        const lw = ctx.measureText(label).width + 12;
        ctx.fillStyle = 'rgba(253,240,236,0.92)';
        roundRect(ctx, config_1.DESIGN_WIDTH / 2 - lw / 2, dangerY - 7, lw, 14, 7);
        ctx.fill();
        ctx.fillStyle = `rgba(214,96,80,${dangerAlpha + 0.34})`;
        ctx.fillText(label, config_1.DESIGN_WIDTH / 2, dangerY + 0.5);
        ctx.restore();
        for (const bx of [exports.JAR.x + 14, exports.JAR.x + exports.JAR.w - 14]) {
            const st = s.dangerTimer > 0 ? 'alert' : 'idle';
            if (drawSlot(ctx, s, 'danger_bell', bx - 6, dangerY - 7, 12, 14, st))
                continue;
            ctx.save();
            ctx.beginPath();
            ctx.arc(bx, dangerY, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(239,68,68,${dangerAlpha + 0.25})`;
            ctx.fill();
            ctx.restore();
        }
    }
    for (const b of s.balls) {
        const spec = config_1.LEVELS[Math.min(b.level, config_1.MAX_LEVEL)];
        drawBall(ctx, b.x, b.y, b.r, spec.color, 1, b.angle, s.ballImage(b.level));
    }
    if (s.mode === 'clear' && s.chain.length > 0) {
        const sel = new Set(s.chain);
        for (const b of s.balls) {
            if (!sel.has(b.id))
                continue;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r + 3, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(251,146,60,0.95)';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }
    for (const p of s.particles) {
        const a = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * a + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
    }
    if (s.mode === 'clear' && s.status === 'playing') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = 'rgba(91,75,72,0.42)';
        ctx.font = '12px -apple-system, sans-serif';
        ctx.fillText('划过 3 个以上相邻的同款球，松手消掉', config_1.DESIGN_WIDTH / 2, config_1.LAYOUT.hudHeight + 24);
    }
    if (s.status === 'playing')
        drawSideBar(ctx, s);
    if (s.status === 'playing' && s.mode === 'merge') {
        const r = (0, state_1.radiusOf)(s.nextLevel);
        const y = s.aimY;
        ctx.save();
        ctx.setLineDash([4, 8]);
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.aimX, y + r);
        ctx.lineTo(s.aimX, groundY);
        ctx.stroke();
        ctx.restore();
        drawBall(ctx, s.aimX, y, r, config_1.LEVELS[Math.min(s.nextLevel, config_1.MAX_LEVEL)].color, s.canShoot ? 1 : 0.45, 0, s.ballImage(s.nextLevel));
    }
    if (s.status !== 'ready')
        drawHud(ctx, s);
    if (s.mode === 'merge' && (s.status === 'playing' || s.status === 'stageClear')) {
        drawEvolutionChain(ctx, s);
        drawTalentStrip(ctx, s);
    }
    if (s.status === 'playing' || s.status === 'stageClear')
        drawComboAndToast(ctx, s);
    ctx.restore();
    if (s.status === 'ready')
        drawHome(ctx, s);
    if (s.status === 'stageClear') {
        try {
            drawVictory(ctx, s);
        }
        catch (e) {
            drawResultFallback(ctx, s, true);
        }
    }
    if (s.status === 'over') {
        try {
            drawOver(ctx, s);
        }
        catch (e) {
            drawResultFallback(ctx, s, false);
        }
    }
    if (s.pauseOpen && s.status === 'playing')
        drawPauseOverlay(ctx, s);
    if (s.catHouseOpen)
        drawCatHouse(ctx, s);
    if (s.shopOpen) {
        try {
            drawShop(ctx, s);
        }
        catch (e) {
        }
    }
    if (s.talentOpen)
        drawTalentPanel(ctx, s);
}
exports.READY_TALENT = { x: 32, y: 366, w: 311, h: 54 };
function hitReadyTalents(x, y) {
    const T = exports.READY_TALENT;
    return x >= T.x && x <= T.x + T.w && y >= T.y && y <= T.y + T.h;
}
function hitReadyCatHouse(x, y) {
    const C = exports.HOME.card;
    return x >= C.x && x <= C.x + C.w && y >= C.y && y <= C.y + C.h;
}
exports.HOME = {
    rowY: 236,
    titleY: 332,
    bestY: 372,
    start: { x: (config_1.DESIGN_WIDTH - 212) / 2, y: 424, w: 212, h: 78 },
    title: { x: (config_1.DESIGN_WIDTH - 300) / 2, y: 40, w: 300, h: 75 },
    room: { x: 11.5, y: 118, w: 352, h: 241 },
    card: { x: 31.5, y: 512, w: 98, h: 46 },
    card2: { x: 138.5, y: 512, w: 98, h: 46 },
    card3: { x: 245.5, y: 512, w: 98, h: 46 },
};
exports.HOME_DECO = (() => {
    const rs = [15, 20, 27, 36, 47];
    const overlap = 6;
    const width = rs.reduce((w, r) => w + r * 2 - overlap, 0) + overlap;
    let cursor = Math.max(20, (config_1.DESIGN_WIDTH - width) / 2);
    return rs.map((r, i) => {
        const x = cursor + r;
        cursor += r * 2 - overlap;
        return { r, lv: i + 1, x };
    });
})();
function homeTile(ctx, x, y, w, h) {
    ctx.save();
    ctx.shadowColor = 'rgba(198,142,124,0.20)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    roundRect(ctx, x, y, w, h, 16);
    ctx.fillStyle = 'rgba(255,252,249,0.94)';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, x, y, w, h, 16);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2;
    ctx.stroke();
}
function drawHome(ctx, s) {
    ctx.save();
    ctx.fillStyle = '#FFF6F0';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    ctx.save();
    ctx.fillStyle = 'rgba(206,150,136,0.09)';
    for (const [x, y, r] of [
        [26, 300, 7],
        [348, 268, 8],
        [40, 470, 6],
        [338, 500, 6],
        [186, 640, 6],
    ]) {
        drawPaw(ctx, x, y, r);
    }
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.save();
    ctx.beginPath();
    ctx.arc(34, 28, 17, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,252,249,0.98)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(240,168,140,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    drawCatChip(ctx, 34, 28, 14, s);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(91,75,72,0.85)';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText(`Lv.${Math.max(1, s.bestStage)} 铲屎官`, 56, 25);
    ctx.fillStyle = 'rgba(91,75,72,0.45)';
    ctx.font = '9px -apple-system, sans-serif';
    ctx.fillText(s.best > 0 ? `最高 ${s.best} 分` : '还没开过局', 56, 39);
    const walletPill = (r, icon, value, color, fallback) => {
        homeTile(ctx, r.x, r.y, r.w, r.h);
        if (!drawSlot(ctx, s, icon, r.x + 6, r.y + 8, 16, 16))
            fallback();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        ctx.font = 'bold 11px -apple-system, sans-serif';
        ctx.fillText(value, r.x + 25, r.y + r.h / 2 + 0.5);
    };
    walletPill({ x: 186, y: 12, w: 86, h: 32 }, 'icon_coin', fmtNum(s.walletCoin), '#C98A2E', () => drawStar(ctx, 200, 28, 7.5, true));
    walletPill({ x: 277, y: 12, w: 86, h: 32 }, 'icon_fish', fmtNum(s.walletFish), '#3F8FA8', () => drawFish(ctx, 291, 28, 8));
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    const T = exports.HOME.title;
    const titleImg = s.uiImages.title_logo || s.uiImages.home_title;
    if (titleImg) {
        ctx.drawImage(titleImg, T.x, T.y, T.w, T.h);
    }
    else {
        ctx.fillStyle = '#E8642F';
        ctx.font = 'bold 34px -apple-system, sans-serif';
        ctx.fillText('合成大肥猫', config_1.DESIGN_WIDTH / 2, T.y + 52);
    }
    const R = exports.HOME.room;
    const roomImg = s.uiImages.home_room;
    if (roomImg) {
        ctx.save();
        ctx.shadowColor = 'rgba(198,142,124,0.22)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 3;
        roundRect(ctx, R.x, R.y, R.w, R.h, 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.restore();
        ctx.save();
        roundRect(ctx, R.x, R.y, R.w, R.h, 20);
        ctx.clip();
        ctx.drawImage(roomImg, R.x, R.y, R.w, R.h);
        ctx.restore();
        ctx.save();
        roundRect(ctx, R.x, R.y, R.w, R.h, 20);
        ctx.strokeStyle = 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 9.5px -apple-system, sans-serif';
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = 'rgba(255,250,244,0.8)';
        ctx.strokeText(`猫舍 ${s.cats}/${s.catCap}`, R.x + R.w * 0.643, R.y + R.h * 0.185);
        ctx.fillStyle = '#6B4A34';
        ctx.fillText(`猫舍 ${s.cats}/${s.catCap}`, R.x + R.w * 0.643, R.y + R.h * 0.185);
        ctx.restore();
    }
    const TT = exports.READY_TALENT;
    ctx.save();
    ctx.shadowColor = 'rgba(198,142,124,0.20)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    roundRect(ctx, TT.x, TT.y, TT.w, TT.h, 18);
    ctx.fillStyle = 'rgba(255,252,249,0.95)';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, TT.x, TT.y, TT.w, TT.h, 18);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(240,135,60,0.45)';
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#E8642F';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.fillText(`选天赋 ${s.roster.length}/${config_1.TALENT_SLOTS}`, TT.x + 56, TT.y + 22);
    ctx.fillStyle = 'rgba(91,75,72,0.55)';
    ctx.font = '10px -apple-system, sans-serif';
    const sub2 = s.roster.length > 0
        ? s.roster
            .map((id) => config_1.TALENT_GROUPS.find((g) => g.id === id))
            .filter((g) => !!g)
            .map((g) => g.short)
            .join(' · ') + ' · 天赋猫咪带你飞'
        : `已解锁 ${s.unlockedTalents.length}/8 组，点这里挑两组`;
    ctx.fillText(sub2, TT.x + 56, TT.y + 40);
    drawCatChip(ctx, TT.x + 28, TT.y + TT.h / 2, 13, s);
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(91,75,72,0.30)';
    ctx.font = 'bold 16px -apple-system, sans-serif';
    ctx.fillText('›', TT.x + TT.w - 16, TT.y + TT.h / 2 + 1);
    const S = exports.HOME.start;
    const btnImg = s.uiImages.btn_start_on;
    ctx.save();
    ctx.shadowColor = 'rgba(226,110,50,0.32)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    if (btnImg) {
        ctx.drawImage(btnImg, S.x, S.y, S.w, S.h);
    }
    else {
        roundRect(ctx, S.x, S.y, S.w, S.h, S.h / 2);
        const sg = ctx.createLinearGradient(0, S.y, 0, S.y + S.h);
        sg.addColorStop(0, '#FFB055');
        sg.addColorStop(1, '#E96F2A');
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 19px -apple-system, sans-serif';
        ctx.fillText('开始游戏', config_1.DESIGN_WIDTH / 2, S.y + S.h / 2 + 1);
        ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();
    const C = exports.HOME.card;
    homeTile(ctx, C.x, C.y, C.w, C.h);
    drawCatChip(ctx, C.x + 18, C.y + C.h / 2, 10, s);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(91,75,72,0.78)';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('猫舍收藏', C.x + 33, C.y + 18);
    ctx.fillStyle = 'rgba(91,75,72,0.45)';
    ctx.font = '8.5px -apple-system, sans-serif';
    ctx.fillText(`${s.cats}/${s.catCap} 只`, C.x + 33, C.y + 32);
    const C2 = exports.HOME.card2;
    homeTile(ctx, C2.x, C2.y, C2.w, C2.h);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(91,75,72,0.78)';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('今日最佳', C2.x + 12, C2.y + 18);
    ctx.fillStyle = s.todayBest > 0 ? '#E8642F' : 'rgba(91,75,72,0.35)';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.fillText(s.todayBest > 0 ? String(s.todayBest) : '—', C2.x + 12, C2.y + 33);
    const C3 = exports.HOME.card3;
    homeTile(ctx, C3.x, C3.y, C3.w, C3.h);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(91,75,72,0.78)';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('无尽模式', C3.x + 12, C3.y + 18);
    ctx.fillStyle = s.endlessBest > 0 ? '#E8642F' : 'rgba(91,75,72,0.35)';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.fillText(s.endlessBest > 0 ? String(s.endlessBest) : '不设上限', C3.x + 12, C3.y + 33);
    const py = 578;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    roundRect(ctx, 52, py, config_1.DESIGN_WIDTH - 104, 20, 10);
    ctx.fillStyle = 'rgba(255,252,249,0.72)';
    ctx.fill();
    ctx.fillStyle = 'rgba(91,75,72,0.45)';
    ctx.font = '9.5px -apple-system, sans-serif';
    ctx.fillText('点住左右拖动瞄准，松手落球 · 两只同款猫会合成', config_1.DESIGN_WIDTH / 2, py + 11);
    ctx.fillStyle = 'rgba(91,75,72,0.28)';
    ctx.font = '8px -apple-system, sans-serif';
    ctx.fillText('v0.0.21', config_1.DESIGN_WIDTH / 2, py + 35);
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
}
exports.HOME_WALLET = [
    { x: 186, y: 12, w: 86, h: 32 },
    { x: 277, y: 12, w: 86, h: 32 },
];
function hitHomeWallet(x, y) {
    for (let i = 0; i < exports.HOME_WALLET.length; i++)
        if (inRect(x, y, exports.HOME_WALLET[i]))
            return i;
    return -1;
}
function hitReadyEndless(x, y) {
    const C = exports.HOME.card3;
    return x >= C.x && x <= C.x + C.w && y >= C.y && y <= C.y + C.h;
}
function hitReadyStart(x, y) {
    const S = exports.HOME.start;
    return x >= S.x && x <= S.x + S.w && y >= S.y && y <= S.y + S.h;
}
exports.CAT_HOUSE_LAYOUT = {
    cols: 3,
    rows: 4,
    cellW: 104,
    cellH: 86,
    gapX: 8,
    gapY: 6,
    top: 108,
    back: { x: 12, y: 20, w: 38, h: 38 },
    tabs: { y: 72, h: 28, gap: 6 },
    prevBtn: { x: 20, y: 484, w: 28, h: 22 },
    nextBtn: { x: config_1.DESIGN_WIDTH - 48, y: 496, w: 30, h: 26 },
    interact: { x: 20, y: 522, w: 108, h: 34 },
    unlock: { x: 134, y: 522, w: 108, h: 34 },
    shop: { x: 248, y: 522, w: 108, h: 34 },
    closeBtn: { w: 200, h: 34, y: 566 },
};
exports.CATS_PER_PAGE = exports.CAT_HOUSE_LAYOUT.cols * exports.CAT_HOUSE_LAYOUT.rows;
exports.CAT_HOUSE_PAGES = Math.ceil(config_1.CAT_KINDS.length / exports.CATS_PER_PAGE);
function catKindIndices(filter = 'all') {
    const out = [];
    for (let i = 0; i < config_1.CAT_KINDS.length; i++) {
        if (filter === 'all' || config_1.CAT_SERIES[i] === filter)
            out.push(i);
    }
    return out;
}
function catHousePages(filter = 'all') {
    return Math.max(1, Math.ceil(catKindIndices(filter).length / exports.CATS_PER_PAGE));
}
function catTabRects() {
    const L = exports.CAT_HOUSE_LAYOUT;
    const widths = config_1.CAT_SERIES_TABS.map((t) => (t.id === 'all' ? 64 : 78));
    const total = widths.reduce((a, b) => a + b, 0) + L.tabs.gap * (widths.length - 1);
    let x = (config_1.DESIGN_WIDTH - total) / 2;
    return widths.map((w) => {
        const r = { x, y: L.tabs.y, w, h: L.tabs.h };
        x += w + L.tabs.gap;
        return r;
    });
}
function catHouseButtonRect(btn) {
    const x = (config_1.DESIGN_WIDTH - btn.w) / 2;
    return { x, y: btn.y, w: btn.w, h: btn.h };
}
function hitCatHouseClose(x, y) {
    const r = catHouseButtonRect(exports.CAT_HOUSE_LAYOUT.closeBtn);
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function inRect(x, y, r) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
const hitCatHouseBack = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.back);
exports.hitCatHouseBack = hitCatHouseBack;
function hitCatHouseCell(x, y) {
    const L = exports.CAT_HOUSE_LAYOUT;
    const gridW = L.cols * L.cellW + (L.cols - 1) * L.gapX;
    const left = (config_1.DESIGN_WIDTH - gridW) / 2;
    for (let k = 0; k < exports.CATS_PER_PAGE; k++) {
        const col = k % L.cols;
        const row = Math.floor(k / L.cols);
        const rx = left + col * (L.cellW + L.gapX);
        const ry = L.top + row * (L.cellH + L.gapY);
        if (x >= rx && x <= rx + L.cellW && y >= ry && y <= ry + L.cellH)
            return k;
    }
    return -1;
}
const hitCatHouseInteract = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.interact);
exports.hitCatHouseInteract = hitCatHouseInteract;
const hitCatHouseUnlock = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.unlock);
exports.hitCatHouseUnlock = hitCatHouseUnlock;
function hitCatTab(x, y) {
    const rects = catTabRects();
    for (let i = 0; i < rects.length; i++)
        if (inRect(x, y, rects[i]))
            return i;
    return -1;
}
const hitCatHousePrev = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.prevBtn);
exports.hitCatHousePrev = hitCatHousePrev;
const hitCatHouseNext = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.nextBtn);
exports.hitCatHouseNext = hitCatHouseNext;
function drawCatHouse(ctx, s) {
    const L = exports.CAT_HOUSE_LAYOUT;
    const total = config_1.CAT_KINDS.length;
    const owned = config_1.CAT_KINDS.filter((_, i) => (s.catCounts[i] || 0) > 0).length;
    const ratio = owned / total;
    const filter = s.catHouseFilter;
    const list = catKindIndices(filter);
    const pages = catHousePages(filter);
    const page = Math.max(0, Math.min(pages - 1, s.catHousePage));
    ctx.save();
    const houseBg = s.uiImages.bg_house;
    if (houseBg) {
        ctx.drawImage(houseBg, 0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    }
    else {
        const bg = ctx.createLinearGradient(0, 0, 0, config_1.DESIGN_HEIGHT);
        bg.addColorStop(0, '#FFF9F1');
        bg.addColorStop(0.6, '#FDEFE3');
        bg.addColorStop(1, '#FCE6D6');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    }
    const B = L.back;
    if (!drawSlot(ctx, s, 'btn_back', B.x, B.y, B.w, B.h)) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(B.x + B.w / 2, B.y + B.h / 2, B.w / 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,252,249,0.92)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(233,186,160,0.7)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(B.x + 23, B.y + 11);
        ctx.lineTo(B.x + 14, B.y + 19);
        ctx.lineTo(B.x + 23, B.y + 27);
        ctx.strokeStyle = '#8A6A52';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
    }
    if (drawSlot(ctx, s, 'word_house_title', 44, 28, 288, 42)) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 18px -apple-system, sans-serif';
        ctx.fillStyle = '#8A5A3A';
        ctx.fillText('猫舍收藏', 172, 50);
        ctx.font = 'bold 14px -apple-system, sans-serif';
        ctx.fillStyle = '#E8873C';
        ctx.fillText(`(${owned}/${total})`, 246, 51);
        ctx.restore();
    }
    else {
        ctx.save();
        ctx.translate(config_1.DESIGN_WIDTH / 2, 52);
        ctx.rotate(-0.015);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 23px -apple-system, sans-serif';
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(255,255,255,0.96)';
        ctx.strokeText('猫舍收藏', -34, 0);
        ctx.fillStyle = '#8A5A3C';
        ctx.fillText('猫舍收藏', -34, 0);
        ctx.font = 'bold 15px -apple-system, sans-serif';
        ctx.lineWidth = 4;
        ctx.strokeText(`(${owned}/${total})`, 62, 3);
        ctx.fillStyle = '#E8873C';
        ctx.fillText(`(${owned}/${total})`, 62, 3);
        ctx.restore();
    }
    const rects = catTabRects();
    config_1.CAT_SERIES_TABS.forEach((t, i) => {
        const r = rects[i];
        const active = t.id === filter;
        ctx.save();
        if (drawSlot(ctx, s, 'pill_tab', r.x, r.y, r.w, r.h, active ? 'on' : 'off')) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = active ? '#7A3B1E' : '#8A6A52';
            ctx.font = `bold ${active ? 12 : 11.5}px -apple-system, sans-serif`;
            ctx.fillText(t.label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
            ctx.restore();
            return;
        }
        roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2);
        if (active) {
            const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
            g.addColorStop(0, '#F7A45C');
            g.addColorStop(1, '#EE7F3A');
            ctx.fillStyle = g;
            ctx.fill();
        }
        else {
            ctx.fillStyle = 'rgba(255,252,249,0.94)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(240,205,180,0.9)';
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = active ? '#ffffff' : '#8A6A52';
        ctx.font = `bold ${active ? 12.5 : 11.5}px -apple-system, sans-serif`;
        ctx.fillText(t.label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
        ctx.restore();
    });
    const gridW = L.cols * L.cellW + (L.cols - 1) * L.gapX;
    const left = (config_1.DESIGN_WIDTH - gridW) / 2;
    const start = page * exports.CATS_PER_PAGE;
    for (let k = 0; k < exports.CATS_PER_PAGE; k++) {
        const seq = start + k;
        if (seq >= list.length)
            break;
        const i = list[seq];
        const kind = config_1.CAT_KINDS[i];
        const n = s.catCounts[i] || 0;
        const col = k % L.cols;
        const row = Math.floor(k / L.cols);
        const x = left + col * (L.cellW + L.gapX);
        const y = L.top + row * (L.cellH + L.gapY);
        const cx = x + L.cellW / 2;
        const locked = n === 0;
        const full = n >= config_1.CAT_CAP_PER_KIND;
        if (!drawSlot(ctx, s, 'card_cat', x, y, L.cellW, L.cellH, locked ? 'locked' : full ? 'full' : 'owned')) {
            ctx.save();
            roundRect(ctx, x, y, L.cellW, L.cellH, 12);
            ctx.fillStyle = locked ? 'rgba(240,230,220,0.92)' : '#FFFDFA';
            ctx.fill();
            ctx.strokeStyle = locked
                ? 'rgba(206,180,158,0.75)'
                : full
                    ? 'rgba(240,135,60,0.95)'
                    : 'rgba(243,201,172,0.95)';
            ctx.lineWidth = full ? 2.4 : 1.6;
            ctx.stroke();
            ctx.restore();
        }
        const faceR = 26;
        const faceY = y + 38;
        if (locked) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, faceY, faceR, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(214,196,180,0.75)';
            ctx.fill();
            ctx.restore();
            ctx.save();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.font = 'bold 24px -apple-system, sans-serif';
            ctx.fillText('?', cx, faceY + 1);
            ctx.restore();
        }
        else {
            const art = s.catImages[i];
            if (art) {
                try {
                    ctx.drawImage(art, cx - faceR, faceY - faceR, faceR * 2, faceR * 2);
                }
                catch (e) {
                    drawCatFace(ctx, cx, faceY, faceR * 0.9, kind.body, kind.ear);
                }
            }
            else {
                drawCatFace(ctx, cx, faceY, faceR * 0.9, kind.body, kind.ear);
            }
        }
        const rar = config_1.RARITY[config_1.CAT_RARITY[i]];
        ctx.save();
        roundRect(ctx, x + 4, y + 4, 21, 13, 6.5);
        ctx.fillStyle = rar.bg;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = rar.color;
        ctx.font = 'bold 8px -apple-system, sans-serif';
        ctx.fillText(config_1.CAT_RARITY[i], x + 14.5, y + 11);
        ctx.restore();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = locked ? 'rgba(138,116,100,0.7)' : '#7A5A46';
        ctx.font = 'bold 10.5px -apple-system, sans-serif';
        ctx.fillText(kind.name, cx, y + L.cellH - 11);
        const tag = locked ? '未解锁' : full ? '已集满' : '已收集';
        const tagState = locked ? 'locked' : full ? 'full' : 'owned';
        ctx.save();
        ctx.font = 'bold 8px -apple-system, sans-serif';
        const tw = ctx.measureText(tag).width + 9;
        const tx = x + L.cellW - tw - 4;
        const ty = y + 4;
        if (!drawSlot(ctx, s, 'tag_state', tx, ty, tw, 13, tagState)) {
            roundRect(ctx, tx, ty, tw, 13, 6.5);
            ctx.fillStyle = locked ? 'rgba(214,196,180,0.92)' : freeTagColor(full);
            ctx.fill();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = locked ? 'rgba(255,255,255,0.95)' : '#ffffff';
        ctx.fillText(tag, tx + tw / 2, ty + 7);
        ctx.restore();
    }
    if (pages > 1) {
        if (!drawSlot(ctx, s, 'btn_nav', L.prevBtn.x, L.prevBtn.y, L.prevBtn.w, L.prevBtn.h, page > 0 ? 'on' : 'off')) {
            drawArrow(ctx, L.prevBtn, page > 0 ? '#8A6A52' : 'rgba(91,75,72,0.16)', -1);
        }
        if (!drawSlot(ctx, s, 'btn_nav', L.nextBtn.x, L.nextBtn.y, L.nextBtn.w, L.nextBtn.h, page < pages - 1 ? 'on' : 'off')) {
            drawArrow(ctx, L.nextBtn, page < pages - 1 ? '#8A6A52' : 'rgba(91,75,72,0.16)', 1);
        }
    }
    const barW = 240;
    const barX = (config_1.DESIGN_WIDTH - barW) / 2;
    const barY = 489;
    if (drawSlot(ctx, s, 'bar_progress', barX, barY, barW, 12, 'track')) {
        const fw = Math.max(0, Math.min(1, ratio)) * barW;
        if (fw > 2) {
            ctx.save();
            const bg2 = ctx.createLinearGradient(barX, 0, barX + barW, 0);
            bg2.addColorStop(0, '#F59A45');
            bg2.addColorStop(1, '#FBC15E');
            roundRect(ctx, barX, barY, Math.max(12, fw), 12, 6);
            ctx.fillStyle = bg2;
            ctx.fill();
            ctx.restore();
        }
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(122,90,70,0.72)';
    ctx.font = '10px -apple-system, sans-serif';
    const pct = Math.round(ratio * 100);
    ctx.fillText(pages > 1
        ? `当前解锁进度: ${pct}% · ${page + 1}/${pages} 页 · 解锁更多猫咪获得专属特权！`
        : `当前解锁进度: ${pct}% · 解锁更多猫咪获得专属特权！`, config_1.DESIGN_WIDTH / 2, 510);
    const btn = (r, label, primary) => {
        ctx.save();
        if (drawSlot(ctx, s, primary ? 'btn_primary' : 'btn_secondary', r.x, r.y, r.w, r.h)) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = primary ? '#ffffff' : '#8A6A52';
            ctx.font = 'bold 13px -apple-system, sans-serif';
            ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
            ctx.restore();
            return;
        }
        roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2);
        if (primary) {
            const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
            g.addColorStop(0, '#F9A85F');
            g.addColorStop(1, '#EE7F3A');
            ctx.fillStyle = g;
            ctx.fill();
            ctx.shadowColor = 'rgba(226,110,50,0.28)';
        }
        else {
            ctx.fillStyle = 'rgba(255,252,249,0.96)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(240,205,180,0.95)';
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = primary ? '#ffffff' : '#8A6A52';
        ctx.font = 'bold 13px -apple-system, sans-serif';
        ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
        ctx.restore();
    };
    btn(L.interact, '猫咪互动', false);
    btn(L.unlock, '合成解锁', false);
    btn(L.shop, '兑换卡牌', true);
    const cl = catHouseButtonRect(L.closeBtn);
    ctx.save();
    roundRect(ctx, cl.x, cl.y, cl.w, cl.h, cl.h / 2);
    ctx.fillStyle = 'rgba(255,252,249,0.86)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(233,186,160,0.75)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(122,90,70,0.85)';
    ctx.font = 'bold 13px -apple-system, sans-serif';
    ctx.fillText('收起', cl.x + cl.w / 2, cl.y + cl.h / 2 + 0.5);
    ctx.restore();
    ctx.restore();
}
exports.SHOP_LAYOUT = {
    panel: { x: 18, y: 70, w: 339, h: 520 },
    grid: { top: 196, cols: 3, rows: 3, cellW: 95, cellH: 92, gapX: 7, gapY: 8 },
    close: { w: 200, h: 34, y: 520 },
};
exports.SHOP_CELLS = exports.SHOP_LAYOUT.grid.cols * exports.SHOP_LAYOUT.grid.rows;
exports.SHOP_TABS = [
    { id: 'all', label: '全部' },
    { id: 'N', label: '普通' },
    { id: 'R', label: '稀有' },
    { id: 'SR', label: '史诗' },
    { id: 'SSR', label: '传说' },
];
function shopTabRects() {
    const widths = [58, 62, 62, 62, 62];
    const gap = 6;
    const total = widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1);
    let x = (config_1.DESIGN_WIDTH - total) / 2;
    const y = 162;
    return widths.map((w) => {
        const r = { x, y, w, h: 26 };
        x += w + gap;
        return r;
    });
}
function shopCellRect(k) {
    const G = exports.SHOP_LAYOUT.grid;
    const gw = G.cols * G.cellW + (G.cols - 1) * G.gapX;
    const left = (config_1.DESIGN_WIDTH - gw) / 2;
    const col = k % G.cols;
    const row = Math.floor(k / G.cols);
    return {
        x: left + col * (G.cellW + G.gapX),
        y: G.top + row * (G.cellH + G.gapY),
        w: G.cellW,
        h: G.cellH,
    };
}
function hitShopTab(x, y) {
    const rects = shopTabRects();
    for (let i = 0; i < rects.length; i++)
        if (inRect(x, y, rects[i]))
            return i;
    return -1;
}
function hitShopCell(x, y) {
    for (let k = 0; k < exports.SHOP_CELLS; k++)
        if (inRect(x, y, shopCellRect(k)))
            return k;
    return -1;
}
function hitShopClose(x, y) {
    const r = shopCloseRect();
    return inRect(x, y, r);
}
function shopCloseRect() {
    const c = exports.SHOP_LAYOUT.close;
    return { x: (config_1.DESIGN_WIDTH - c.w) / 2, y: c.y, w: c.w, h: c.h };
}
const hitCatHouseShop = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.shop);
exports.hitCatHouseShop = hitCatHouseShop;
function shopPages(kinds) {
    return Math.max(1, Math.ceil(kinds.length / exports.SHOP_CELLS));
}
function drawShop(ctx, s) {
    const P = exports.SHOP_LAYOUT.panel;
    ctx.save();
    ctx.fillStyle = 'rgba(28,20,16,0.5)';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,40,0.18)';
    ctx.shadowBlur = 16;
    roundRect(ctx, P.x, P.y, P.w, P.h, 24);
    ctx.fillStyle = '#FFF9EF';
    ctx.fill();
    ctx.restore();
    roundRect(ctx, P.x, P.y, P.w, P.h, 24);
    ctx.strokeStyle = 'rgba(240,201,138,0.95)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, P.x + 3, P.y + 3, P.w - 6, 62, 21);
    ctx.fillStyle = 'rgba(255,235,205,0.9)';
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#8A5A3C';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.fillText('猫罐头兑换', config_1.DESIGN_WIDTH / 2, P.y + 34);
    ctx.fillStyle = 'rgba(122,90,70,0.6)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText('用金币或鱼干换猫 · 每个品种最多 5 只', config_1.DESIGN_WIDTH / 2, P.y + 52);
    const wy = P.y + 66;
    const pill = (x, w, iconKey, iconDraw, value) => {
        roundRect(ctx, x, wy, w, 24, 12);
        ctx.fillStyle = 'rgba(255,246,228,0.95)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(240,205,172,0.9)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (!drawSlot(ctx, s, iconKey, x + 5, wy + 3, 18, 18))
            iconDraw();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#8A5A3C';
        ctx.font = 'bold 12px -apple-system, sans-serif';
        ctx.fillText(value, x + 27, wy + 13);
    };
    pill(42, 128, 'icon_coin', () => drawStar(ctx, 42 + 14, wy + 12, 8, true), fmtNum(s.walletCoin));
    pill(205, 128, 'icon_fish', () => drawFish(ctx, 205 + 14, wy + 12, 9), fmtNum(s.walletFish));
    const tabs = shopTabRects();
    exports.SHOP_TABS.forEach((t, i) => {
        const r = tabs[i];
        const active = s.shopFilter === t.id;
        const meta = t.id === 'all' ? null : config_1.RARITY[t.id];
        roundRect(ctx, r.x, r.y, r.w, r.h, r.h / 2);
        ctx.fillStyle = active ? (meta ? meta.color : '#EE7F3A') : 'rgba(255,252,249,0.96)';
        ctx.fill();
        ctx.strokeStyle = active ? 'transparent' : 'rgba(240,205,180,0.9)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = active ? '#ffffff' : meta ? meta.color : '#8A6A52';
        ctx.font = `bold ${active ? 12 : 11}px -apple-system, sans-serif`;
        ctx.fillText(t.label, r.x + r.w / 2, r.y + r.h / 2 + 0.5);
    });
    const kinds = s.shopKinds();
    const pages = shopPages(kinds);
    const page = Math.max(0, Math.min(pages - 1, s.shopPage));
    const start = page * exports.SHOP_CELLS;
    for (let k = 0; k < exports.SHOP_CELLS; k++) {
        const seq = start + k;
        if (seq >= kinds.length)
            break;
        const kind = kinds[seq];
        const name = config_1.CAT_KINDS[kind].name;
        const price = s.priceOf(kind);
        const own = s.catCounts[kind] || 0;
        const full = own >= config_1.CAT_CAP_PER_KIND;
        const R = shopCellRect(k);
        const cx = R.x + R.w / 2;
        roundRect(ctx, R.x, R.y, R.w, R.h, 12);
        ctx.fillStyle = full ? 'rgba(243,236,228,0.95)' : '#FFFDFA';
        ctx.fill();
        ctx.strokeStyle = full ? 'rgba(206,180,158,0.7)' : `${config_1.RARITY[price.rarity].color}55`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        const rar = config_1.RARITY[price.rarity];
        const badgeW = price.off && !full ? 40 : 21;
        roundRect(ctx, R.x + 4, R.y + 4, badgeW, 13, 6.5);
        ctx.fillStyle = rar.bg;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = rar.color;
        ctx.font = 'bold 8px -apple-system, sans-serif';
        ctx.fillText(price.rarity, R.x + 14.5, R.y + 11);
        if (price.off && !full) {
            ctx.fillStyle = '#E4652F';
            ctx.font = 'bold 7.5px -apple-system, sans-serif';
            ctx.fillText('8折', R.x + 31, R.y + 11);
        }
        const faceR = 22;
        const faceY = R.y + 40;
        const art = s.catImages[kind];
        if (full) {
            ctx.save();
            ctx.globalAlpha = 0.45;
        }
        if (art) {
            try {
                ctx.drawImage(art, cx - faceR, faceY - faceR, faceR * 2, faceR * 2);
            }
            catch (e) {
                drawCatFace(ctx, cx, faceY, faceR * 0.9, config_1.CAT_KINDS[kind].body, config_1.CAT_KINDS[kind].ear);
            }
        }
        else {
            drawCatFace(ctx, cx, faceY, faceR * 0.9, config_1.CAT_KINDS[kind].body, config_1.CAT_KINDS[kind].ear);
        }
        ctx.restore();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = full ? 'rgba(138,116,100,0.6)' : '#7A5A46';
        ctx.font = 'bold 10.5px -apple-system, sans-serif';
        ctx.fillText(name, cx, R.y + 70);
        ctx.textAlign = 'right';
        ctx.fillStyle = full ? '#C08A2E' : 'rgba(122,90,70,0.5)';
        ctx.font = 'bold 8.5px -apple-system, sans-serif';
        ctx.fillText(`${own}/${config_1.CAT_CAP_PER_KIND}`, R.x + R.w - 5, R.y + 84);
        if (full) {
            ctx.fillStyle = '#B0A296';
            ctx.font = 'bold 10px -apple-system, sans-serif';
            ctx.fillText('已集满', cx, R.y + 84);
        }
        else if (price.coin > 0) {
            if (!drawSlot(ctx, s, 'icon_coin', cx - 30, R.y + 74, 16, 16))
                drawStar(ctx, cx - 22, R.y + 82, 7, true);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#C98A2E';
            ctx.font = 'bold 10.5px -apple-system, sans-serif';
            ctx.fillText(fmtNum(price.coin), cx - 12, R.y + 84);
        }
        else {
            if (!drawSlot(ctx, s, 'icon_fish', cx - 30, R.y + 74, 16, 16))
                drawFish(ctx, cx - 22, R.y + 82, 7);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#3F8FA8';
            ctx.font = 'bold 10.5px -apple-system, sans-serif';
            ctx.fillText(fmtNum(price.fish), cx - 12, R.y + 84);
        }
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(122,90,70,0.55)';
    ctx.font = '9.5px -apple-system, sans-serif';
    ctx.fillText(pages > 1 ? `第 ${page + 1}/${pages} 页 · 点卡片直接兑换` : '点卡片直接兑换 · 每日 3 款 8 折', config_1.DESIGN_WIDTH / 2, 504);
    const cr = shopCloseRect();
    roundRect(ctx, cr.x, cr.y, cr.w, cr.h, cr.h / 2);
    ctx.fillStyle = 'rgba(255,252,249,0.96)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(233,186,160,0.85)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8A6A52';
    ctx.font = 'bold 13px -apple-system, sans-serif';
    ctx.fillText('收起', cr.x + cr.w / 2, cr.y + cr.h / 2 + 0.5);
    ctx.restore();
}
function freeTagColor(full) {
    return full ? 'rgba(240,135,60,0.95)' : 'rgba(168,196,150,0.95)';
}
function drawArrow(ctx, r, color, dir) {
    ctx.beginPath();
    ctx.moveTo(r.x + r.w / 2 - 5 * dir, r.y + 8);
    ctx.lineTo(r.x + r.w / 2 + 5 * dir, r.y + r.h / 2);
    ctx.lineTo(r.x + r.w / 2 - 5 * dir, r.y + r.h - 8);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
}
function drawCatFace(ctx, cx, cy, r, body, ear) {
    ctx.fillStyle = ear;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.9, cy - r * 0.45);
    ctx.lineTo(cx - r * 0.62, cy - r * 1.15);
    ctx.lineTo(cx - r * 0.12, cy - r * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.9, cy - r * 0.45);
    ctx.lineTo(cx + r * 0.62, cy - r * 1.15);
    ctx.lineTo(cx + r * 0.12, cy - r * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.95, 0, Math.PI * 2);
    ctx.fillStyle = body;
    ctx.fill();
    ctx.fillStyle = '#5B4B48';
    ctx.beginPath();
    ctx.arc(cx - r * 0.34, cy - r * 0.1, Math.max(1, r * 0.11), 0, Math.PI * 2);
    ctx.arc(cx + r * 0.34, cy - r * 0.1, Math.max(1, r * 0.11), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.32, Math.max(1, r * 0.09), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(120,70,60,0.55)';
    ctx.fill();
}
exports.RESULT_VICTORY = {
    panel: { x: 24, y: 238, w: 327, h: 402 },
    stars: { y: 314, gap: 68, r: 25 },
    scoreY: 358,
    reward: { x: 34, y: 382, w: 307, h: 92 },
    unlock: { x: 36, y: 476, w: 303, h: 42 },
    next: { x: 72, y: 530, w: 200, h: 48 },
    share: { x: 286, y: 534, w: 64, h: 40 },
};
exports.RESULT_OVER = {
    panel: { x: 26, y: 92, w: 323, h: 474 },
    band: { h: 54 },
    stat: { x: 44, y: 296, w: 287, h: 92 },
    revive: { x: 54, y: 400, w: 267, h: 48 },
    again: { x: 54, y: 456, w: 267, h: 44 },
    homeY: 420,
};
function drawPanelEar(ctx, s, x, y, w, h) {
    const img = uiArt(s, 'panel_ear');
    if (!img)
        return false;
    ctx.drawImage(img, x, y, w, h);
    return true;
}
function drawStar(ctx, cx, cy, r, on) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.46;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (i === 0)
            ctx.moveTo(px, py);
        else
            ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (on) {
        const g = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
        g.addColorStop(0, '#FFD46B');
        g.addColorStop(1, '#F0A02E');
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    else {
        ctx.fillStyle = 'rgba(122,90,70,0.14)';
        ctx.fill();
    }
}
function fmtNum(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function drawRibbon(ctx, title, sub, y = 22, h = 58) {
    ctx.save();
    for (const dir of [-1, 1]) {
        const ex = dir < 0 ? 30 : config_1.DESIGN_WIDTH - 30;
        ctx.beginPath();
        ctx.moveTo(ex, y + 8);
        ctx.lineTo(ex + dir * 28, y + 20);
        ctx.lineTo(ex, y + h - 4);
        ctx.closePath();
        ctx.fillStyle = '#D98429';
        ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(160,90,30,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    roundRect(ctx, 30, y, config_1.DESIGN_WIDTH - 60, h, 12);
    const rg = ctx.createLinearGradient(0, y, 0, y + h);
    rg.addColorStop(0, '#FCE09A');
    rg.addColorStop(0.5, '#F5BE55');
    rg.addColorStop(1, '#ECA43A');
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8A4A14';
    ctx.font = 'bold 21px -apple-system, sans-serif';
    ctx.fillText(title, config_1.DESIGN_WIDTH / 2, y + (sub ? 21 : h / 2));
    if (sub) {
        ctx.font = 'bold 12.5px -apple-system, sans-serif';
        ctx.fillText(sub, config_1.DESIGN_WIDTH / 2, y + 43);
    }
}
function drawCatEars(ctx, cx, topY, halfW, h, color) {
    for (const dir of [-1, 1]) {
        const ex = cx + dir * halfW;
        ctx.beginPath();
        ctx.moveTo(ex - dir * 26, topY + 14);
        ctx.quadraticCurveTo(ex - dir * 10, topY - h, ex + dir * 6, topY + 2);
        ctx.quadraticCurveTo(ex + dir * 16, topY + 10, ex + dir * 26, topY + 16);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}
function drawFish(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#F7C287';
    ctx.strokeStyle = '#DE9A55';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(r * 0.95, 0);
    ctx.lineTo(r * 0.25, -r * 0.5);
    ctx.lineTo(r * 0.25, r * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(-r * 0.15, 0);
    ctx.scale(0.8, 0.55);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.restore();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8A5A3A';
    ctx.beginPath();
    ctx.arc(-r * 0.55, -r * 0.12, Math.max(1, r * 0.11), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}
function drawVictory(ctx, s) {
    const V = exports.RESULT_VICTORY;
    const P = V.panel;
    ctx.save();
    ctx.fillStyle = 'rgba(58,40,34,0.42)';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    drawSlot(ctx, s, 'deco_confetti', 0, 0, config_1.DESIGN_WIDTH, 180);
    if (!drawSlot(ctx, s, 'ribbon_gold', -4, 12, config_1.DESIGN_WIDTH + 8, 94, 'win')) {
        drawRibbon(ctx, '过关大吉！', '合成大肥猫！');
    }
    else {
        if (!s.uiImages['ribbon_gold@win_text']) {
            ctx.save();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#8A4A14';
            ctx.font = 'bold 21px -apple-system, sans-serif';
            ctx.fillText('过关大吉！', config_1.DESIGN_WIDTH / 2, 40);
            ctx.font = 'bold 12.5px -apple-system, sans-serif';
            ctx.fillText('合成大肥猫！', config_1.DESIGN_WIDTH / 2, 60);
            ctx.restore();
        }
    }
    drawSlot(ctx, s, 'deco_victory_cat', (config_1.DESIGN_WIDTH - 256) / 2, P.y - 104, 256, 154);
    const earArt = !!uiArt(s, 'panel_ear');
    if (!earArt)
        drawCatEars(ctx, config_1.DESIGN_WIDTH / 2, P.y, 122, 38, '#F6BE97');
    if (!drawPanelEar(ctx, s, P.x, P.y, P.w, P.h)) {
        ctx.save();
        ctx.shadowColor = 'rgba(120,70,50,0.28)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        roundRect(ctx, P.x, P.y, P.w, P.h, 26);
        ctx.fillStyle = '#FFF6EA';
        ctx.fill();
        ctx.restore();
        roundRect(ctx, P.x, P.y, P.w, P.h, 26);
        ctx.strokeStyle = 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    const ratio = Math.min(1, s.stageProgress / Math.max(1, s.target));
    const stars = ratio >= 1 ? 3 : ratio >= 0.7 ? 2 : 1;
    for (let i = 0; i < 3; i++) {
        const cx = config_1.DESIGN_WIDTH / 2 + (i - 1) * V.stars.gap;
        if (!drawSlot(ctx, s, 'star', cx - V.stars.r, V.stars.y - V.stars.r, V.stars.r * 2, V.stars.r * 2, i < stars ? 'on' : 'off')) {
            drawStar(ctx, cx, V.stars.y, V.stars.r, i < stars);
        }
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8A6449';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.fillStyle = '#8A6449';
    ctx.fillText('本关得分：', config_1.DESIGN_WIDTH / 2 - 52, V.scoreY - 4);
    ctx.fillStyle = '#EF7A3C';
    ctx.font = 'bold 23px -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(fmtNum(s.stageProgress), config_1.DESIGN_WIDTH / 2 + 20, V.scoreY);
    ctx.textAlign = 'center';
    const R = V.reward;
    ctx.save();
    roundRect(ctx, R.x - 8, R.y - 16, R.w + 16, 108, 14);
    ctx.fillStyle = 'rgba(255,243,214,0.8)';
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(138,100,73,0.85)';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('获得奖励：', R.x + R.w / 2, R.y + 2);
    const cells = [
        ['金币', `+${fmtNum(s.stageProgress)}`],
        ['鱼干', `+${fmtNum(Math.round(s.stageProgress / 40))}`],
        ['奶白猫咪', s.catFlash > 0 ? '+1' : '0'],
    ];
    const icoR = 21;
    cells.forEach((c, i) => {
        const cx = R.x + R.w * (i + 0.5) / 3;
        const ic = R.y + 32;
        if (i === 0) {
            if (!drawSlot(ctx, s, 'icon_coin', cx - icoR, ic - icoR, icoR * 2, icoR * 2))
                drawStar(ctx, cx, ic, icoR * 0.85, true);
        }
        else if (i === 1) {
            if (!drawSlot(ctx, s, 'icon_fish', cx - icoR, ic - icoR, icoR * 2, icoR * 2))
                drawFish(ctx, cx, ic, icoR);
        }
        else if (drawSlot(ctx, s, 'icon_reward_cat', cx - icoR, ic - icoR, icoR * 2, icoR * 2)) {
        }
        else {
            drawCatChip(ctx, cx, ic, icoR * 0.9, s);
        }
        ctx.textAlign = 'center';
        ctx.fillStyle = '#EF7A3C';
        ctx.font = 'bold 14px -apple-system, sans-serif';
        ctx.fillText(c[1], cx, ic + icoR + 17);
        ctx.fillStyle = 'rgba(122,90,70,0.62)';
        ctx.font = '9.5px -apple-system, sans-serif';
        ctx.fillText(c[0], cx, ic + icoR + 31);
    });
    const U = V.unlock;
    if (!drawSlot(ctx, s, 'pill_unlock', U.x, U.y, U.w, U.h)) {
        roundRect(ctx, U.x, U.y, U.w, U.h, 22);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(240,170,110,0.55)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
    }
    const kindName = config_1.CAT_KINDS[s.catVariant] ? config_1.CAT_KINDS[s.catVariant].name : '小猫';
    drawCatChip(ctx, U.x + 24, U.y + U.h / 2, 13, s);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8A6449';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText(`猫舍 +1：${kindName}`, U.x + 44, U.y + U.h / 2 + 1);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(122,90,70,0.5)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(`已养 ${s.cats}/${s.catCap}`, U.x + U.w - 14, U.y + U.h / 2 + 1);
    const N = V.next;
    ctx.save();
    ctx.shadowColor = 'rgba(226,110,50,0.32)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    roundRect(ctx, N.x, N.y, N.w, N.h, N.h / 2);
    ctx.fillStyle = '#F0954A';
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 17px -apple-system, sans-serif';
    ctx.fillText('下一关', N.x + N.w / 2, N.y + N.h / 2 + 1);
    const SH = V.share;
    const shImgOk = drawSlot(ctx, s, 'btn_share', SH.x, SH.y, SH.w, SH.h);
    const shg = ctx.createLinearGradient(0, SH.y, 0, SH.y + SH.h);
    shg.addColorStop(0, '#FFBFC9');
    shg.addColorStop(1, '#F2909F');
    if (!shImgOk) {
        roundRect(ctx, SH.x, SH.y, SH.w, SH.h, SH.h / 2);
        ctx.fillStyle = shg;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText('分享', SH.x + SH.w / 2, SH.y + SH.h / 2 + 1);
    ctx.textBaseline = 'alphabetic';
    drawSlot(ctx, s, 'deco_panel_cat', P.x + 2, P.y + P.h - 66, 64, 62);
    ctx.fillStyle = 'rgba(122,90,70,0.5)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText('奖励已入钱包 · 猫咪已入住猫舍', config_1.DESIGN_WIDTH / 2, P.y + P.h - 16);
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
}
function drawOver(ctx, s) {
    const O = exports.RESULT_OVER;
    const P = O.panel;
    ctx.save();
    ctx.fillStyle = 'rgba(58,40,34,0.46)';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    const overEarArt = !!uiArt(s, 'panel_ear');
    if (!overEarArt)
        drawCatEars(ctx, config_1.DESIGN_WIDTH / 2, P.y, 126, 40, '#F6BE97');
    ctx.save();
    ctx.shadowColor = 'rgba(120,70,50,0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, P.x, P.y, P.w, P.h, 26);
    ctx.fillStyle = '#FFF6EA';
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, P.x, P.y, P.w, P.h, 26);
    ctx.clip();
    if (!drawSlot(ctx, s, 'band_top', P.x, P.y, P.w, O.band.h, 'over')) {
        const bandG = ctx.createLinearGradient(0, P.y, 0, P.y + O.band.h);
        bandG.addColorStop(0, '#FCE09A');
        bandG.addColorStop(0.55, '#F5BE55');
        bandG.addColorStop(1, '#ECA43A');
        ctx.fillStyle = bandG;
        ctx.fillRect(P.x, P.y, P.w, O.band.h);
    }
    ctx.restore();
    roundRect(ctx, P.x, P.y, P.w, P.h, 26);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8A4A14';
    ctx.font = 'bold 21px -apple-system, sans-serif';
    ctx.fillText('满员啦！', P.x + P.w / 2 - 26, P.y + 28);
    drawCatChip(ctx, P.x + P.w - 44, P.y + 28, 15, s);
    const heap = [
        [-52, 84, 0], [0, 80, 1], [52, 84, 2],
        [-26, 118, 3], [26, 118, 4], [0, 152, 5],
    ];
    heap.forEach(([dx, dy, i], n) => {
        const cx = config_1.DESIGN_WIDTH / 2 + dx;
        const cy = P.y + dy;
        const art = s.catImages[(n * 5 + i) % s.catImages.length];
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        if (art)
            ctx.drawImage(art, cx - 26, cy - 26, 52, 52);
        else
            drawCatFace(ctx, cx, cy, 22, config_1.CAT_KINDS[n % config_1.CAT_KINDS.length].body, config_1.CAT_KINDS[n % config_1.CAT_KINDS.length].ear);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
    ctx.fillStyle = 'rgba(138,100,73,0.8)';
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(s.overLine || '再来一次吧', config_1.DESIGN_WIDTH / 2, P.y + 190);
    const D = O.stat;
    roundRect(ctx, D.x, D.y, D.w, D.h, 14);
    ctx.fillStyle = '#FFF1E0';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8A6449';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText(`最终得分 ${fmtNum(s.score)}`, D.x + 14, D.y + 22);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(122,90,70,0.6)';
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(s.endless ? `无尽最高 ${fmtNum(s.endlessBest)}` : `历史最高 ${fmtNum(s.best)}`, D.x + D.w - 14, D.y + 22);
    const ratio = Math.max(0, Math.min(1, s.stageProgress / Math.max(1, s.target)));
    const barX = D.x + 14;
    const barW = D.w - 28;
    const barY2 = D.y + 42;
    roundRect(ctx, barX, barY2, barW, 10, 5);
    ctx.fillStyle = 'rgba(190,150,120,0.25)';
    ctx.fill();
    if (!s.endless) {
        roundRect(ctx, barX, barY2, Math.max(8, barW * ratio), 10, 5);
        ctx.fillStyle = '#F2A24A';
        ctx.fill();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(122,90,70,0.7)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText(s.endless
        ? `无尽模式 · 本局 ${fmtNum(s.score)} 分`
        : `达成 ${Math.round(ratio * 100)}% · 第 ${s.stage} 关 ${s.stageProgress}/${s.target}`, barX, D.y + 72);
    ctx.textAlign = 'right';
    ctx.fillText(s.endless ? `无尽最高 ${fmtNum(s.endlessBest)}` : `最高关卡 第 ${s.bestStage} 关`, D.x + D.w - 14, D.y + 72);
    const RV = O.revive;
    const canRevive = !s.reviveUsed;
    ctx.save();
    ctx.shadowColor = canRevive ? 'rgba(226,110,50,0.3)' : 'rgba(0,0,0,0)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    roundRect(ctx, RV.x, RV.y, RV.w, RV.h, RV.h / 2);
    ctx.fillStyle = canRevive ? '#F0954A' : 'rgba(190,168,152,0.5)';
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.fillText(canRevive ? '免费复活一次（清掉最高 3 颗）' : '本局已用过复活', RV.x + RV.w / 2, RV.y + RV.h / 2 + 1);
    const AG = O.again;
    roundRect(ctx, AG.x, AG.y, AG.w, AG.h, AG.h / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(240,170,110,0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#B57A46';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.fillText(s.endless ? '再来一局（无尽）' : '从第 1 关重新开始', AG.x + AG.w / 2, AG.y + AG.h / 2 + 1);
    const hw = 118;
    const hh = 30;
    const hx = (config_1.DESIGN_WIDTH - hw) / 2;
    const hy = P.y + O.homeY;
    roundRect(ctx, hx, hy, hw, hh, hh / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(214,176,146,0.8)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    const homeIcon = s.uiImages.icon_home;
    if (homeIcon)
        ctx.drawImage(homeIcon, hx + 18, hy + hh / 2 - 8, 16, 16);
    ctx.fillStyle = '#A9713F';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('返回主页', hx + hw / 2 + 8, hy + hh / 2 + 1);
    ctx.textBaseline = 'alphabetic';
    ctx.restore();
}
function hitStartButton(x, y, wide = false) {
    const r = wide ? exports.RESULT_OVER.again : exports.RESULT_VICTORY.next;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function hitResultShare(x, y) {
    const r = exports.RESULT_VICTORY.share;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function hitResultRevive(x, y) {
    const r = exports.RESULT_OVER.revive;
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function hitResultHome(x, y) {
    const cy = exports.RESULT_OVER.panel.y + exports.RESULT_OVER.homeY;
    return Math.abs(x - config_1.DESIGN_WIDTH / 2) <= 70 && Math.abs(y - cy) <= 16;
}
function drawComboAndToast(ctx, s) {
    const cy = config_1.LAYOUT.hudHeight + 20;
    const frenzy = s.frenzyLeft > 0;
    if (frenzy || s.combo >= 2) {
        const label = frenzy ? `猫爪时间 ${s.frenzyLeft.toFixed(1)}s` : `连击 ×${s.combo}`;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 12px -apple-system, sans-serif';
        const w = Math.max(86, ctx.measureText(label).width + 24);
        roundRect(ctx, config_1.DESIGN_WIDTH / 2 - w / 2, cy - 11, w, 22, 11);
        ctx.fillStyle = frenzy ? 'rgba(251,146,60,0.92)' : 'rgba(255,255,255,0.86)';
        ctx.fill();
        ctx.fillStyle = frenzy ? '#fff' : '#EF6C3F';
        ctx.fillText(label, config_1.DESIGN_WIDTH / 2, cy + 1);
        if (!frenzy && s.combo >= 2) {
            const ratio = s.comboWindow > 0 ? Math.max(0, s.comboTimer / s.comboWindow) : 0;
            roundRect(ctx, config_1.DESIGN_WIDTH / 2 - w / 2 + 6, cy + 13, (w - 12) * ratio, 3, 2);
            ctx.fillStyle = 'rgba(251,146,60,0.75)';
            ctx.fill();
        }
        ctx.restore();
    }
    if (s.toastLeft > 0 && s.toastLine) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.toastLeft);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 15px -apple-system, sans-serif';
        const y = 300;
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.strokeText(s.toastLine, config_1.DESIGN_WIDTH / 2, y);
        ctx.fillStyle = '#EF6C3F';
        ctx.fillText(s.toastLine, config_1.DESIGN_WIDTH / 2, y);
        ctx.restore();
    }
}
exports.SIDE_BAR = {
    x: 353,
    r: 15,
    items: [
        { kind: 'settings', y: 196, label: '设置' },
        { kind: 'undo', y: 268, label: '回退' },
        { kind: 'drum', y: 340, label: '滚筒' },
        { kind: 'restart', y: 412, label: '重开' },
        { kind: 'home', y: 484, label: '主页' },
    ],
};
function drawItemIcon(ctx, kind, cx, cy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (kind === 'settings') {
        for (let i = 0; i < 3; i++) {
            const yy = cy - 7 + i * 7;
            ctx.beginPath();
            ctx.moveTo(cx - 9, yy);
            ctx.lineTo(cx + 9, yy);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + (i === 1 ? -4 : 4), yy, 2.6, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        }
    }
    else if (kind === 'shake') {
        roundRect(ctx, cx - 6, cy - 10, 12, 20, 3);
        ctx.stroke();
        for (const dir of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(cx + dir * 9, cy, 5, dir < 0 ? Math.PI * 0.62 : -Math.PI * 0.38, dir < 0 ? Math.PI * 1.38 : Math.PI * 0.38);
            ctx.stroke();
        }
    }
    else if (kind === 'undo') {
        ctx.beginPath();
        ctx.moveTo(cx - 3, cy - 6);
        ctx.lineTo(cx - 9, cy);
        ctx.lineTo(cx - 3, cy + 6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 7, Math.PI * 0.85, Math.PI * 1.95);
        ctx.stroke();
    }
    else if (kind === 'drum') {
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0.3, Math.PI * 1.2);
        ctx.stroke();
    }
    else if (kind === 'restart') {
        ctx.beginPath();
        ctx.arc(cx, cy, 8, Math.PI * 0.35, Math.PI * 1.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 6, cy - 8);
        ctx.lineTo(cx + 9, cy - 3);
        ctx.lineTo(cx + 4, cy - 1);
        ctx.stroke();
    }
    else {
        ctx.beginPath();
        ctx.moveTo(cx - 9, cy - 1);
        ctx.lineTo(cx, cy - 9);
        ctx.lineTo(cx + 9, cy - 1);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy - 1);
        ctx.lineTo(cx - 6, cy + 8);
        ctx.lineTo(cx + 6, cy + 8);
        ctx.lineTo(cx + 6, cy - 1);
        ctx.stroke();
    }
    ctx.restore();
}
function drawSideBar(ctx, s) {
    const B = exports.SIDE_BAR;
    for (const it of B.items) {
        const isItem = it.kind === 'undo' || it.kind === 'drum';
        const left = isItem ? s.itemCount(it.kind) : -1;
        const on = isItem ? left > 0 : true;
        const sw = B.r * 2 + 8;
        const slotState = isItem ? (on ? 'usable' : 'empty') : 'usable';
        if (drawSlot(ctx, s, 'slot_item', B.x - sw / 2, it.y - sw / 2 + 3, sw, sw, slotState)) {
        }
        else if (s.uiImages[isItem && !on ? 'slot_off' : 'slot_on']) {
            const slot = s.uiImages[isItem && !on ? 'slot_off' : 'slot_on'];
            ctx.drawImage(slot, B.x - sw / 2, it.y - sw / 2 + 3, sw, sw);
        }
        else {
            ctx.save();
            ctx.beginPath();
            ctx.arc(B.x, it.y, B.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,252,249,0.94)';
            ctx.fill();
            ctx.strokeStyle = isItem && !on ? 'rgba(91,75,72,0.18)' : 'rgba(240,135,60,0.55)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
        }
        const iconKey = it.kind === 'drum' ? 'icon_drum' : `icon_${it.kind}`;
        const iw = B.r * 1.42;
        const iconState = isItem ? (on ? 'active' : 'default') : 'default';
        if (drawSlot(ctx, s, iconKey, B.x - iw / 2, it.y - iw / 2 + 3, iw, iw, iconState)) {
        }
        else if (s.uiImages[`icon_${it.kind}`]) {
            const icon = s.uiImages[`icon_${it.kind}`];
            ctx.save();
            if (!on && isItem)
                ctx.globalAlpha = 0.45;
            ctx.drawImage(icon, B.x - iw / 2, it.y - iw / 2 + 3, iw, iw);
            ctx.restore();
        }
        else {
            drawItemIcon(ctx, it.kind, B.x, it.y, isItem && !on ? 'rgba(91,75,72,0.30)' : it.kind === 'restart' || it.kind === 'home' ? 'rgba(91,75,72,0.55)' : '#E8642F');
        }
        if (isItem) {
            ctx.save();
            const bx = B.x + B.r - 8;
            const by = it.y + B.r - 9;
            if (!drawSlot(ctx, s, 'badge_count', bx - 8, by - 8, 16, 16, on ? 'normal' : 'zero')) {
                ctx.beginPath();
                ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
                ctx.fillStyle = on ? '#E8642F' : 'rgba(91,75,72,0.35)';
                ctx.fill();
            }
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 9px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(on ? String(left) : '+', bx, by + 0.5);
            ctx.restore();
        }
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(91,75,72,0.55)';
        ctx.font = '9px -apple-system, sans-serif';
        ctx.fillText(it.label, B.x, it.y + B.r + 11);
        ctx.restore();
    }
}
function hitItemButton(x, y) {
    const B = exports.SIDE_BAR;
    for (let i = 0; i < 3; i++) {
        const it = B.items[i];
        if (Math.hypot(x - B.x, y - it.y) <= B.r + 6)
            return i;
    }
    return -1;
}
function hitBarRestart(x, y) {
    const it = exports.SIDE_BAR.items[3];
    return Math.hypot(x - exports.SIDE_BAR.x, y - it.y) <= exports.SIDE_BAR.r + 6;
}
function hitBarHome(x, y) {
    const it = exports.SIDE_BAR.items[4];
    return Math.hypot(x - exports.SIDE_BAR.x, y - it.y) <= exports.SIDE_BAR.r + 6;
}
exports.TALENT_PANEL = {
    w: 336,
    h: 520,
    top: 76,
    rowX: 16,
    rowW: 304,
    rowH: 40,
    gap: 3,
    rowTop: 84,
    confirmY: 436,
    confirmH: 44,
    resetY: 496,
};
const TALENT_ROW_STEP = exports.TALENT_PANEL.rowH + exports.TALENT_PANEL.gap;
function drawTalentPanel(ctx, s) {
    const P = exports.TALENT_PANEL;
    const x = (config_1.DESIGN_WIDTH - P.w) / 2;
    const top = P.top;
    ctx.save();
    ctx.fillStyle = 'rgba(60,40,36,0.34)';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    for (const dir of [-1, 1]) {
        const ex = config_1.DESIGN_WIDTH / 2 + dir * 118;
        ctx.beginPath();
        ctx.moveTo(ex - 30 * dir, top + 18);
        ctx.lineTo(ex + 4 * dir, top - 24);
        ctx.lineTo(ex + 30 * dir, top + 18);
        ctx.closePath();
        ctx.fillStyle = '#F0A574';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(ex - 14 * dir, top + 12);
        ctx.lineTo(ex + 2 * dir, top - 12);
        ctx.lineTo(ex + 16 * dir, top + 12);
        ctx.closePath();
        ctx.fillStyle = '#F7C7A8';
        ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(config_1.DESIGN_WIDTH / 2, top + 2, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#F2B33C';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(config_1.DESIGN_WIDTH / 2, top + 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#D98A1E';
    ctx.fill();
    ctx.save();
    ctx.shadowColor = 'rgba(120,70,50,0.28)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, x, top, P.w, P.h, 26);
    ctx.fillStyle = '#FFF6EA';
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, x, top, P.w, P.h, 26);
    ctx.clip();
    ctx.fillStyle = '#F2A26B';
    ctx.fillRect(x, top, P.w, 52);
    ctx.restore();
    roundRect(ctx, x, top, P.w, P.h, 26);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 19px -apple-system, sans-serif';
    ctx.fillText(`选天赋 (${s.roster.length}/${config_1.TALENT_SLOTS})`, config_1.DESIGN_WIDTH / 2, top + 30);
    ctx.fillStyle = 'rgba(120,80,60,0.72)';
    ctx.font = '10px -apple-system, sans-serif';
    ctx.fillText('挑 2 组带上，助你合成特大肥猫！', config_1.DESIGN_WIDTH / 2, top + 69);
    for (let i = 0; i < config_1.TALENT_GROUPS.length; i++) {
        const g = config_1.TALENT_GROUPS[i];
        const rx = x + P.rowX;
        const ry = top + P.rowTop + i * TALENT_ROW_STEP;
        const cy = ry + P.rowH / 2;
        const unlocked = s.talentUnlocked(g.id);
        const picked = s.hasTalent(g.id);
        roundRect(ctx, rx, ry, P.rowW, P.rowH, P.rowH / 2);
        ctx.fillStyle = picked ? '#FFEBD8' : unlocked ? '#FFFDFA' : 'rgba(238,232,226,0.85)';
        ctx.fill();
        ctx.strokeStyle = picked ? '#F2A24A' : unlocked ? 'rgba(214,186,163,0.7)' : 'rgba(200,190,182,0.5)';
        ctx.lineWidth = picked ? 2 : 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rx + 24, cy, 15, 0, Math.PI * 2);
        ctx.fillStyle = picked ? '#FFF4E4' : 'rgba(255,247,238,0.95)';
        ctx.fill();
        const art = s.talentArt[i];
        if (art) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(rx + 24, cy, 14, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            if (!unlocked)
                ctx.globalAlpha = 0.45;
            ctx.drawImage(art, rx + 10, cy - 14, 28, 28);
            ctx.restore();
        }
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = unlocked ? '#7A5A46' : 'rgba(120,105,98,0.5)';
        ctx.font = 'bold 12px -apple-system, sans-serif';
        ctx.fillText(g.name, rx + 48, cy - 6);
        ctx.fillStyle = unlocked ? 'rgba(122,90,70,0.6)' : 'rgba(120,105,98,0.38)';
        ctx.font = '9.5px -apple-system, sans-serif';
        const best = Math.max.apply(null, g.members.map((m) => s.catCounts[m] || 0));
        ctx.fillText(unlocked ? g.desc : `还差 ${Math.max(0, config_1.TALENT_UNLOCK_COUNT - best)} 只解锁`, rx + 48, cy + 8, P.rowW - 100);
        if (picked) {
            ctx.beginPath();
            ctx.arc(rx + P.rowW - 20, cy, 9, 0, Math.PI * 2);
            ctx.fillStyle = '#F2A33C';
            ctx.fill();
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 11px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('✓', rx + P.rowW - 20, cy + 1);
        }
        else if (!unlocked) {
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(120,105,98,0.4)';
            ctx.font = 'bold 11px -apple-system, sans-serif';
            ctx.fillText('锁', rx + P.rowW - 18, cy + 1);
        }
    }
    ctx.save();
    ctx.shadowColor = 'rgba(226,110,50,0.32)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    roundRect(ctx, config_1.DESIGN_WIDTH / 2 - 100, top + P.confirmY, 200, P.confirmH, P.confirmH / 2);
    ctx.fillStyle = '#F0A24A';
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 17px -apple-system, sans-serif';
    ctx.fillText('确认进入', config_1.DESIGN_WIDTH / 2, top + P.confirmY + P.confirmH / 2 + 1);
    ctx.fillStyle = 'rgba(150,110,90,0.85)';
    ctx.font = '12px -apple-system, sans-serif';
    ctx.fillText('重置选择', config_1.DESIGN_WIDTH / 2, top + P.resetY);
    const names = s.roster
        .map((id) => config_1.TALENT_GROUPS.find((g) => g.id === id))
        .filter((g) => !!g)
        .map((g) => `【${g.desc}】`)
        .join('');
    ctx.fillStyle = 'rgba(120,86,64,0.8)';
    ctx.font = '9.5px -apple-system, sans-serif';
    ctx.fillText(names ? `已选天赋：${names}` : '还没选天赋，至少选 1 组再进关', config_1.DESIGN_WIDTH / 2, top + P.h - 12);
    ctx.restore();
}
function hitTalentCard(x, y) {
    const P = exports.TALENT_PANEL;
    const ox = (config_1.DESIGN_WIDTH - P.w) / 2;
    const top = P.top + P.rowTop;
    for (let i = 0; i < config_1.TALENT_GROUPS.length; i++) {
        const ry = top + i * TALENT_ROW_STEP;
        if (x >= ox + P.rowX && x <= ox + P.rowX + P.rowW && y >= ry && y <= ry + P.rowH)
            return i;
    }
    return -1;
}
function hitTalentClose(x, y) {
    const P = exports.TALENT_PANEL;
    return (x >= config_1.DESIGN_WIDTH / 2 - 100 &&
        x <= config_1.DESIGN_WIDTH / 2 + 100 &&
        y >= P.top + P.confirmY &&
        y <= P.top + P.confirmY + P.confirmH);
}
function hitTalentReset(x, y) {
    const P = exports.TALENT_PANEL;
    return Math.abs(x - config_1.DESIGN_WIDTH / 2) <= 56 && Math.abs(y - (P.top + P.resetY)) <= 14;
}
function drawResultFallback(ctx, s, win) {
    ctx.save();
    ctx.fillStyle = 'rgba(30,22,18,0.55)';
    ctx.fillRect(0, 0, state_1.WORLD.width, state_1.WORLD.height);
    const P = win ? exports.RESULT_VICTORY.panel : exports.RESULT_OVER.panel;
    roundRect(ctx, P.x, P.y, P.w, P.h, 24);
    ctx.fillStyle = '#FFF9EE';
    ctx.fill();
    ctx.strokeStyle = '#F0C98A';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = win ? '#E4652F' : '#7A5A46';
    ctx.font = 'bold 26px -apple-system, sans-serif';
    ctx.fillText(win ? '过关啦！' : '满员啦', state_1.WORLD.width / 2, P.y + 66);
    ctx.fillStyle = '#8A6449';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.fillText(`本关得分 ${fmtNum(s.stageProgress)}`, state_1.WORLD.width / 2, P.y + 112);
    const B = win ? exports.RESULT_VICTORY.next : exports.RESULT_OVER.again;
    roundRect(ctx, B.x, B.y, B.w, B.h, B.h / 2);
    ctx.fillStyle = '#F79A4E';
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.fillText(win ? '下一关' : '再来一局', B.x + B.w / 2, B.y + B.h / 2 + 7);
    ctx.restore();
}

});

window.__loadGame();
