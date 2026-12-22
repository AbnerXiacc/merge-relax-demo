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
exports.CLEAR = exports.SHARE_TITLES = exports.FEEDBACK = exports.CAT_TOTAL_CAP = exports.CAT_CAP_PER_KIND = exports.CAT_COLORS = exports.CAT_KINDS = exports.OVER_LINES = exports.RULES = exports.STAGE = exports.LAYOUT = exports.PHYSICS = exports.SPAWN_LEVELS = exports.MAX_LEVEL = exports.LEVELS = exports.DESIGN_HEIGHT = exports.DESIGN_WIDTH = void 0;
exports.stageTarget = stageTarget;
exports.pickOverLine = pickOverLine;
exports.shareTitle = shareTitle;
exports.scoreOfLevel = scoreOfLevel;
exports.DESIGN_WIDTH = 375;
exports.DESIGN_HEIGHT = 667;
exports.LEVELS = [
    { r: 0, color: '#FFFFFF', name: '空' },
    { r: 16, color: '#FFD9C7', name: '小奶猫' },
    { r: 23, color: '#F6D6E4', name: '布偶猫' },
    { r: 34, color: '#FFE9AE', name: '三花猫' },
    { r: 49, color: '#BBD5E8', name: '蓝猫' },
    { r: 71, color: '#FFC08A', name: '橘猫' },
    { r: 103, color: '#C9B8F2', name: '大胖猫' },
    { r: 148, color: '#F79A7A', name: '大肥猫' },
];
exports.MAX_LEVEL = exports.LEVELS.length - 1;
exports.SPAWN_LEVELS = [1, 1, 2, 2, 3];
exports.PHYSICS = {
    gravity: 2100,
    restitution: 0.32,
    airFriction: 0.999,
    groundFriction: 0.94,
    rollFriction: 0.997,
    sleepSpeed: 26,
    maxStepDistance: 6,
};
exports.LAYOUT = {
    hudHeight: 92,
    aimGap: 6,
};
exports.STAGE = {
    baseTarget: 500,
    targetStep: 300,
    targetAccel: 45,
};
function stageTarget(stage) {
    const n = Math.max(1, stage) - 1;
    return exports.STAGE.baseTarget + exports.STAGE.targetStep * n + exports.STAGE.targetAccel * n * n;
}
exports.RULES = {
    dangerLineY: 132,
    dangerGraceSec: 2.0,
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
function computeViewport(windowWidth, windowHeight, pixelRatio, designWidth, designHeight) {
    const scale = windowWidth / designWidth;
    const drawK = scale * pixelRatio;
    const drawH = windowHeight / scale;
    const offsetY = drawH > designHeight ? (drawH - designHeight) / 2 : 0;
    return { scale, drawK, drawH, offsetY };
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
    if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * w.restitution;
    }
    else if (b.x + b.r > w.width) {
        b.x = w.width - b.r;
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
const TOPPLE_CHANCE = 0.08;
const TOPPLE_SPEED = 16;
function applyToplle(upper, w) {
    if (upper.asleep)
        return;
    if (upper.x - upper.r < 2 || upper.x + upper.r > w.width - 2)
        return;
    if (Math.abs(upper.vx) > 30)
        return;
    if (Math.random() > TOPPLE_CHANCE)
        return;
    upper.asleep = false;
    upper.vx += (Math.random() < 0.5 ? -1 : 1) * TOPPLE_SPEED;
}
function applyContactFriction(a, b, w) {
    if (Math.abs(a.y - b.y) < (a.r + b.r) * 0.55)
        return;
    const damp = 1 - (1 - w.rollFriction) * 0.6;
    a.omega = a.vx / a.r;
    b.omega = b.vx / b.r;
    a.vx *= damp;
    b.vx *= damp;
}
function substep(balls, w, dt, radiusOf, maxLevel, allowMerge = true) {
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
    const toBurst = [];
    for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            const minDist = a.r + b.r;
            if (dist >= minDist || dist === 0)
                continue;
            if (allowMerge && a.level === b.level && a.level < maxLevel) {
                toMerge.push([a, b]);
                continue;
            }
            if (allowMerge && a.level === b.level && a.level >= maxLevel) {
                toBurst.push([a, b]);
                continue;
            }
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = minDist - dist;
            const push = Math.min(overlap / 2 + 0.01, 5);
            a.x -= nx * push;
            a.y -= ny * push;
            b.x += nx * push;
            b.y += ny * push;
            a.asleep = false;
            b.asleep = false;
            a.landed = true;
            b.landed = true;
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
                const jImp = (-(1 + w.restitution) * vn) / 2;
                a.vx -= jImp * nx;
                a.vy -= jImp * ny;
                b.vx += jImp * nx;
                b.vy += jImp * ny;
            }
            applyContactFriction(a, b, w);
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
    if (toBurst.length > 0) {
        const dead = new Set();
        for (const [a, b] of toBurst) {
            if (dead.has(a.id) || dead.has(b.id))
                continue;
            dead.add(a.id);
            dead.add(b.id);
            const x = (a.x + b.x) / 2;
            const y = (a.y + b.y) / 2;
            merges.push({ level: a.level, newLevel: 0, x, y, score: a.level * 20, burst: true });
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
function stepWorld(balls, w, dtSec, radiusOf, maxLevel, substeps = 4, allowMerge = true) {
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
    groundY: config_1.DESIGN_HEIGHT - 24,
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
class GameState {
    constructor(storage) {
        this.storage = storage;
        this.balls = [];
        this.particles = [];
        this.score = 0;
        this.best = 0;
        this.stage = 1;
        this.bestStage = 1;
        this.stageStartScore = 0;
        this.status = 'ready';
        this.aimX = config_1.DESIGN_WIDTH / 2;
        this.nextLevel = randomSpawnLevel();
        this.cooldown = 0;
        this.dangerTimer = 0;
        this.overLine = '';
        this.inviteBest = 0;
        this.catCounts = config_1.CAT_KINDS.map(() => 0);
        this.catVariant = 0;
        this.catHouseOpen = false;
        this.catHousePage = 0;
        this.userCatImage = null;
        this.catFlash = 0;
        this.shake = 0;
        this.mode = 'merge';
        this.clearTimeLeft = 0;
        this.clearTarget = 0;
        this.clearScore = 0;
        this.chain = [];
        this.clearBonus = 0;
        this.clearReward = false;
        this.refillLeft = 0;
        this.refillBudget = 0;
        this.refillTimer = 0;
        this.bestFlushed = 0;
        this.best = storage.get('best') || 0;
        this.bestStage = storage.get('bestStage') || 1;
        for (let i = 0; i < this.catCounts.length; i++) {
            this.catCounts[i] = Math.min(config_1.CAT_CAP_PER_KIND, storage.get(`cat${i}`) || 0);
        }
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
    get target() {
        return (0, config_1.stageTarget)(this.stage);
    }
    get stageProgress() {
        return this.score - this.stageStartScore;
    }
    get stageRatio() {
        return Math.max(0, Math.min(1, this.stageProgress / this.target));
    }
    reset() {
        this.stage = 1;
        this.stageStartScore = 0;
        this.score = 0;
        this.mode = 'merge';
        this.clearBoard();
        this.status = 'playing';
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
    }
    scatter(count) {
        const top = config_1.RULES.dangerLineY + 24;
        const bottom = config_1.DESIGN_HEIGHT - 40;
        let placed = 0;
        let guard = 0;
        while (placed < count && guard < count * 60) {
            guard++;
            const level = 1 + Math.floor(Math.random() * config_1.CLEAR.maxLevel);
            const r = radiusOf(level);
            const x = r + Math.random() * (config_1.DESIGN_WIDTH - r * 2);
            const y = top + Math.random() * Math.max(10, bottom - top);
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
    restart() {
        this.stage = 1;
        this.score = 0;
        this.stageStartScore = 0;
        this.overLine = '';
        this.mode = 'merge';
        this.clearBoard();
        this.status = 'playing';
    }
    checkBest() {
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
        this.nextLevel = randomSpawnLevel();
    }
    setAim(x) {
        const r = radiusOf(this.nextLevel);
        this.aimX = Math.max(r, Math.min(W.width - r, x));
    }
    get aimY() {
        return config_1.RULES.dangerLineY + radiusOf(this.nextLevel) + config_1.LAYOUT.aimGap;
    }
    get canShoot() {
        return this.status === 'playing' && this.cooldown <= 0;
    }
    shoot() {
        if (!this.canShoot)
            return false;
        const level = this.nextLevel;
        const r = radiusOf(level);
        const ball = (0, physics_1.createBall)(this.aimX, this.aimY, level, r);
        ball.vy = 60;
        this.balls.push(ball);
        this.cooldown = config_1.RULES.dropCooldownSec;
        this.nextLevel = randomSpawnLevel();
        return true;
    }
    update(dtSec) {
        const events = { merges: [], popped: 0, scoreGained: 0, gameOver: false, stageClear: false, shot: false, catReward: false, catFull: false };
        if (this.cooldown > 0)
            this.cooldown = Math.max(0, this.cooldown - dtSec);
        if (this.shake > 0)
            this.shake = Math.max(0, this.shake - dtSec * 3);
        if (this.catFlash > 0)
            this.catFlash = Math.max(0, this.catFlash - dtSec);
        if (this.status !== 'playing') {
            this.updateParticles(dtSec);
            return events;
        }
        if (this.mode === 'clear') {
            this.updateClear(dtSec, events);
            this.updateParticles(dtSec);
            return events;
        }
        const merges = (0, physics_1.stepWorld)(this.balls, W, dtSec, radiusOf, config_1.MAX_LEVEL);
        if (merges.length > 0) {
            for (const m of merges) {
                const gained = m.score;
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
            if (this.dangerTimer >= config_1.RULES.dangerGraceSec) {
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
const renderer_1 = require("./render/renderer");
const adapter_1 = require("./platform/adapter");
const info = (0, adapter_1.getWindowInfo)();
const canvas = (0, adapter_1.createCanvas)();
const ctx = canvas.getContext('2d');
canvas.width = Math.round(info.windowWidth * info.pixelRatio);
canvas.height = Math.round(info.windowHeight * info.pixelRatio);
const vp = (0, layout_1.computeViewport)(info.windowWidth, info.windowHeight, info.pixelRatio, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
const scale = vp.scale;
const drawK = vp.drawK;
const drawH = vp.drawH;
const offsetY = vp.offsetY;
const storage = { get: adapter_1.storageGet, set: adapter_1.storageSet };
const state = new state_1.GameState(storage);
let dragging = false;
let lastTs = 0;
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
const savedCat = (0, adapter_1.getSavedCatPhoto)();
if (savedCat) {
    (0, adapter_1.loadImage)(savedCat).then((img) => {
        if (img)
            state.userCatImage = img;
    });
}
function changeCatPhoto() {
    (0, adapter_1.pickCatPhoto)().then((path) => {
        if (!path) {
            (0, adapter_1.toast)('没选图，继续用随机小猫');
            return;
        }
        (0, adapter_1.loadImage)(path).then((img) => {
            if (img) {
                state.userCatImage = img;
                (0, adapter_1.toast)('换好了，这只猫归你了');
            }
            else {
                (0, adapter_1.toast)('这张图读不出来，换一张试试');
            }
        });
    });
}
(0, adapter_1.onTouchStart)((cx, cy) => {
    const p = toDesign(cx, cy);
    dbgStart++;
    dbgLast = `s(${Math.round(cx)},${Math.round(cy)})>d(${Math.round(p.x)},${Math.round(p.y)})`;
    if (state.catHouseOpen) {
        if ((0, renderer_1.hitCatHouseClose)(p.x, p.y)) {
            state.catHouseOpen = false;
        }
        else if ((0, renderer_1.hitCatHouseUpload)(p.x, p.y)) {
            changeCatPhoto();
        }
        else if ((0, renderer_1.hitCatHousePrev)(p.x, p.y)) {
            state.catHousePage = Math.max(0, state.catHousePage - 1);
        }
        else if ((0, renderer_1.hitCatHouseNext)(p.x, p.y)) {
            state.catHousePage = Math.min(renderer_1.CAT_HOUSE_PAGES - 1, state.catHousePage + 1);
        }
        return;
    }
    if (state.cats > 0 && (0, renderer_1.hitCatChip)(p.x, p.y)) {
        state.catHouseOpen = true;
        return;
    }
    if (state.status === 'ready') {
        if ((0, renderer_1.hitStartButton)(p.x, p.y)) {
            state.reset();
            return;
        }
        if ((0, renderer_1.hitReadyCatHouse)(p.x, p.y)) {
            state.catHousePage = 0;
            state.catHouseOpen = true;
        }
        return;
    }
    if (state.status === 'stageClear') {
        if ((0, renderer_1.hitStartButton)(p.x, p.y))
            state.nextStage();
        return;
    }
    if (state.status === 'over') {
        if ((0, renderer_1.hitStartButton)(p.x, p.y, true))
            state.restart();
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
    dbgLast = `m(${Math.round(cx)},${Math.round(cy)})>d(${Math.round(p.x)},${Math.round(p.y)})`;
    if (!dragging)
        return;
    if (state.mode === 'clear') {
        state.extendChainAt(p.x, p.y);
        return;
    }
    state.setAim(p.x);
});
(0, adapter_1.onTouchEnd)(() => {
    dbgEnd++;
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
    const ev = state.catHouseOpen
        ? { merges: [], scoreGained: 0, gameOver: false, stageClear: false, shot: false, catReward: false, catFull: false }
        : state.update(dt);
    if (ev.merges.length > 0 && config_1.FEEDBACK.vibrate)
        (0, adapter_1.vibrate)();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(drawK, 0, 0, drawK, 0, offsetY * drawK);
    (0, renderer_1.render)(ctx, state);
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
            safeTop: info.safeArea ? info.safeArea.top : 20,
        };
    }
    return { windowWidth: 375, windowHeight: 667, pixelRatio: 2, safeTop: 20 };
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
            const img = wx.createImage();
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

__def("render/renderer.js", function(module, exports, require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hitCatHouseNext = exports.hitCatHousePrev = exports.CAT_HOUSE_PAGES = exports.CATS_PER_PAGE = exports.CAT_HOUSE_LAYOUT = void 0;
exports.hitCatChip = hitCatChip;
exports.render = render;
exports.hitReadyCatHouse = hitReadyCatHouse;
exports.hitCatHouseClose = hitCatHouseClose;
exports.hitCatHouseUpload = hitCatHouseUpload;
exports.hitStartButton = hitStartButton;
const config_1 = require("../config");
const state_1 = require("../core/state");
function drawBall(ctx, x, y, r, color, alpha = 1, angle = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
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
function drawHud(ctx, s) {
    if (s.mode === 'clear') {
        drawClearHud(ctx, s);
        return;
    }
    const H = config_1.LAYOUT.hudHeight;
    const bg = ctx.createLinearGradient(0, 0, 0, H + 12);
    bg.addColorStop(0, 'rgba(255,247,242,1)');
    bg.addColorStop(0.7, 'rgba(255,247,242,0.96)');
    bg.addColorStop(1, 'rgba(255,247,242,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, H + 12);
    ctx.strokeStyle = 'rgba(91,75,72,0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, H + 0.5);
    ctx.lineTo(config_1.DESIGN_WIDTH, H + 0.5);
    ctx.stroke();
    const ink = '#5B4B48';
    const mute = 'rgba(91,75,72,0.55)';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('分数', 24, 26);
    ctx.fillStyle = ink;
    ctx.font = 'bold 30px -apple-system, sans-serif';
    ctx.fillText(String(s.score), 24, 56);
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(`最高 ${s.best}`, 24, 78);
    ctx.textAlign = 'center';
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('下一个', config_1.DESIGN_WIDTH / 2, 30);
    const nr = Math.min((0, state_1.radiusOf)(s.nextLevel), 18);
    drawBall(ctx, config_1.DESIGN_WIDTH / 2, 56, nr, config_1.LEVELS[Math.min(s.nextLevel, config_1.MAX_LEVEL)].color, 1, 0);
    ctx.textAlign = 'right';
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(`第 ${s.stage} 关`, config_1.DESIGN_WIDTH - 24, 26);
    ctx.fillStyle = ink;
    ctx.font = 'bold 17px -apple-system, sans-serif';
    ctx.fillText(`${s.stageProgress}/${s.target}`, config_1.DESIGN_WIDTH - 24, 54);
    if (s.cats > 0) {
        const cx = config_1.DESIGN_WIDTH - 34;
        const cy = 78;
        drawCatChip(ctx, cx, cy, 10, s);
        ctx.textAlign = 'right';
        ctx.fillStyle = mute;
        ctx.font = 'bold 12px -apple-system, sans-serif';
        ctx.fillText(`${s.cats}/${s.catCap}`, cx - 15, cy + 4);
    }
}
function drawClearHud(ctx, s) {
    const H = config_1.LAYOUT.hudHeight;
    const bg = ctx.createLinearGradient(0, 0, 0, H + 12);
    bg.addColorStop(0, 'rgba(255,247,242,1)');
    bg.addColorStop(0.7, 'rgba(255,247,242,0.96)');
    bg.addColorStop(1, 'rgba(255,247,242,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, H + 12);
    ctx.strokeStyle = 'rgba(91,75,72,0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, H + 0.5);
    ctx.lineTo(config_1.DESIGN_WIDTH, H + 0.5);
    ctx.stroke();
    const ink = '#5B4B48';
    const mute = 'rgba(91,75,72,0.55)';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('分数', 24, 26);
    ctx.fillStyle = ink;
    ctx.font = 'bold 26px -apple-system, sans-serif';
    ctx.fillText(String(s.score), 24, 56);
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(`第 ${s.stage} 关 · 消消`, 24, 78);
    const t = Math.ceil(s.clearTimeLeft);
    const urgent = s.clearTimeLeft <= 10;
    ctx.textAlign = 'center';
    ctx.fillStyle = urgent ? '#EF4444' : mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('倒计时', config_1.DESIGN_WIDTH / 2, 24);
    ctx.fillStyle = urgent ? '#EF4444' : ink;
    ctx.font = 'bold 34px -apple-system, sans-serif';
    ctx.fillText(String(t), config_1.DESIGN_WIDTH / 2, 60);
    const barW = 90;
    const bx = config_1.DESIGN_WIDTH / 2 - barW / 2;
    ctx.fillStyle = 'rgba(91,75,72,0.10)';
    roundRect(ctx, bx, 70, barW, 5, 3);
    ctx.fill();
    const ratio = Math.max(0, Math.min(1, s.clearTimeLeft / config_1.CLEAR.durationSec));
    if (ratio > 0) {
        roundRect(ctx, bx, 70, barW * ratio, 5, 3);
        ctx.fillStyle = urgent ? '#EF4444' : '#FB923C';
        ctx.fill();
    }
    ctx.textAlign = 'right';
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('目标', config_1.DESIGN_WIDTH - 24, 26);
    ctx.fillStyle = s.clearScore >= s.clearTarget ? '#16A34A' : ink;
    ctx.font = 'bold 17px -apple-system, sans-serif';
    ctx.fillText(`${s.clearScore}/${s.clearTarget}`, config_1.DESIGN_WIDTH - 24, 54);
    ctx.fillStyle = mute;
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText(`剩 ${s.clearRemaining} 颗`, config_1.DESIGN_WIDTH - 24, 72);
    if (s.cats > 0) {
        const cx = config_1.DESIGN_WIDTH - 34;
        const cy = 78;
        drawCatChip(ctx, cx, cy, 10, s);
        ctx.textAlign = 'right';
        ctx.fillStyle = mute;
        ctx.font = 'bold 12px -apple-system, sans-serif';
        ctx.fillText(`${s.cats}/${s.catCap}`, cx - 15, cy + 4);
    }
}
function hitCatChip(x, y) {
    return x >= config_1.DESIGN_WIDTH - 96 && x <= config_1.DESIGN_WIDTH && y >= 60 && y <= config_1.LAYOUT.hudHeight;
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
    const img = s.userCatImage;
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
    const bg = ctx.createLinearGradient(0, 0, 0, config_1.DESIGN_HEIGHT);
    bg.addColorStop(0, '#FFF7F2');
    bg.addColorStop(1, '#FFE8E0');
    ctx.fillStyle = bg;
    ctx.fillRect(-10, -10, config_1.DESIGN_WIDTH + 20, config_1.DESIGN_HEIGHT + 20);
    const groundY = config_1.DESIGN_HEIGHT - 24;
    ctx.strokeStyle = 'rgba(180,140,130,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(config_1.DESIGN_WIDTH, groundY);
    ctx.stroke();
    const dangerY = config_1.RULES.dangerLineY;
    if (s.mode !== 'clear') {
        const dangerAlpha = s.dangerTimer > 0 ? 0.55 : 0.22;
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = `rgba(239,68,68,${dangerAlpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, dangerY);
        ctx.lineTo(config_1.DESIGN_WIDTH, dangerY);
        ctx.stroke();
        ctx.restore();
    }
    for (const b of s.balls) {
        const spec = config_1.LEVELS[Math.min(b.level, config_1.MAX_LEVEL)];
        drawBall(ctx, b.x, b.y, b.r, spec.color, 1, b.angle);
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
        drawBall(ctx, s.aimX, y, r, config_1.LEVELS[Math.min(s.nextLevel, config_1.MAX_LEVEL)].color, s.canShoot ? 1 : 0.45, 0);
    }
    drawHud(ctx, s);
    ctx.restore();
    if (s.status === 'ready' || s.status === 'stageClear' || s.status === 'over') {
        ctx.save();
        ctx.fillStyle = 'rgba(255,247,242,0.9)';
        ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#5B4B48';
        ctx.font = 'bold 26px -apple-system, sans-serif';
        const title = s.status === 'ready'
            ? '合成大肥猫'
            : s.status === 'stageClear'
                ? s.mode === 'clear'
                    ? '猫爪消消 · 完成'
                    : `第 ${s.stage} 关通过`
                : '没过关，再来';
        ctx.fillText(title, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 90);
        ctx.font = '14px -apple-system, sans-serif';
        ctx.fillStyle = 'rgba(91,75,72,0.7)';
        if (s.status === 'stageClear' && s.mode === 'clear') {
            const hit = s.clearScore >= s.clearTarget;
            ctx.fillStyle = hit ? '#16A34A' : 'rgba(91,75,72,0.7)';
            ctx.font = 'bold 14px -apple-system, sans-serif';
            ctx.fillText(`消掉 ${s.clearScore} 分 · 目标 ${s.clearTarget}`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 48);
            ctx.fillStyle = 'rgba(91,75,72,0.7)';
            ctx.font = '13px -apple-system, sans-serif';
            ctx.fillText(hit ? '达标，额外奖励一只小猫' : '没达标，不过关还是要过的', config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 24);
            ctx.fillText(`累计 ${s.score} 分 · 历史最高 ${s.best} 分`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2);
        }
        else if (s.status === 'stageClear') {
            ctx.fillText(`本关 ${s.stageProgress} 分 · 目标 ${s.target}`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 48);
            ctx.fillText(`累计 ${s.score} 分 · 历史最高 ${s.best} 分`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 24);
        }
        else if (s.status === 'over') {
            ctx.fillStyle = '#5B4B48';
            ctx.font = 'bold 19px -apple-system, sans-serif';
            ctx.fillText(s.overLine || '再试一次吧', config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 44);
            ctx.fillStyle = 'rgba(91,75,72,0.7)';
            ctx.font = '13px -apple-system, sans-serif';
            ctx.fillText(`第 ${s.stage} 关没过去（${s.stageProgress}/${s.target}）`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 20);
            ctx.fillText(`本次 ${s.score} 分 · 历史最高 ${s.best} 分`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2);
            ctx.fillText(`最高关卡 第 ${s.bestStage} 关`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 + 20);
        }
        else {
            ctx.fillText('点住左右拖动瞄准，松手落球', config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 52);
            ctx.fillText('两个相同的球撞在一起就会升级', config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 26);
            if (s.inviteBest > 0) {
                ctx.fillStyle = '#FB923C';
                ctx.font = 'bold 13px -apple-system, sans-serif';
                ctx.fillText(`朋友最高 ${s.inviteBest} 分，超过他`, config_1.DESIGN_WIDTH / 2, config_1.DESIGN_HEIGHT / 2 - 2);
            }
        }
        const bw = s.status === 'over' ? 214 : 168;
        const bh = 50;
        const bx = (config_1.DESIGN_WIDTH - bw) / 2;
        const by = config_1.DESIGN_HEIGHT / 2 + 30;
        roundRect(ctx, bx, by, bw, bh, 25);
        ctx.fillStyle = '#FB923C';
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 17px -apple-system, sans-serif';
        ctx.textBaseline = 'middle';
        const btnText = s.status === 'ready' ? '开始' : s.status === 'stageClear' ? '下一关' : '从第 1 关重新开始';
        ctx.fillText(btnText, config_1.DESIGN_WIDTH / 2, by + bh / 2 + 1);
        if (s.status === 'ready') {
            const cy = config_1.DESIGN_HEIGHT / 2 + 92;
            const cw = 168;
            const ch = 44;
            roundRect(ctx, (config_1.DESIGN_WIDTH - cw) / 2, cy, cw, ch, 22);
            ctx.fillStyle = 'rgba(91,75,72,0.09)';
            ctx.fill();
            ctx.fillStyle = '#5B4B48';
            ctx.font = 'bold 15px -apple-system, sans-serif';
            ctx.fillText(`我的猫舍 ${s.cats}/${s.catCap}`, config_1.DESIGN_WIDTH / 2, cy + ch / 2 + 1);
        }
        ctx.restore();
    }
    if (s.catHouseOpen)
        drawCatHouse(ctx, s);
}
function hitReadyCatHouse(x, y) {
    const cw = 168;
    const ch = 44;
    const cy = config_1.DESIGN_HEIGHT / 2 + 92;
    return x >= (config_1.DESIGN_WIDTH - cw) / 2 && x <= (config_1.DESIGN_WIDTH + cw) / 2 && y >= cy && y <= cy + ch;
}
exports.CAT_HOUSE_LAYOUT = {
    cols: 5,
    rows: 3,
    cellW: 64,
    cellH: 92,
    gapX: 8,
    gapY: 8,
    top: 146,
    prevBtn: { x: 34, y: 474, w: 40, h: 34 },
    nextBtn: { x: config_1.DESIGN_WIDTH - 74, y: 474, w: 40, h: 34 },
    uploadBtn: { w: 180, h: 44, y: 524 },
    closeBtn: { w: 180, h: 44, y: 576 },
};
exports.CATS_PER_PAGE = exports.CAT_HOUSE_LAYOUT.cols * exports.CAT_HOUSE_LAYOUT.rows;
exports.CAT_HOUSE_PAGES = Math.ceil(config_1.CAT_KINDS.length / exports.CATS_PER_PAGE);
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
const hitCatHousePrev = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.prevBtn);
exports.hitCatHousePrev = hitCatHousePrev;
const hitCatHouseNext = (x, y) => inRect(x, y, exports.CAT_HOUSE_LAYOUT.nextBtn);
exports.hitCatHouseNext = hitCatHouseNext;
function hitCatHouseUpload(x, y) {
    const r = catHouseButtonRect(exports.CAT_HOUSE_LAYOUT.uploadBtn);
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function drawCatHouse(ctx, s) {
    const L = exports.CAT_HOUSE_LAYOUT;
    ctx.save();
    ctx.fillStyle = '#FFF7F2';
    ctx.fillRect(0, 0, config_1.DESIGN_WIDTH, config_1.DESIGN_HEIGHT);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#5B4B48';
    ctx.font = 'bold 23px -apple-system, sans-serif';
    ctx.fillText('我的猫舍', config_1.DESIGN_WIDTH / 2, 84);
    ctx.fillStyle = 'rgba(91,75,72,0.6)';
    ctx.font = '12px -apple-system, sans-serif';
    ctx.fillText(`已收集 ${s.cats} / ${s.catCap} 只 · ${config_1.CAT_KINDS.length} 个品种`, config_1.DESIGN_WIDTH / 2, 110);
    const page = Math.max(0, Math.min(exports.CAT_HOUSE_PAGES - 1, s.catHousePage));
    const start = page * exports.CATS_PER_PAGE;
    const gridW = L.cols * L.cellW + (L.cols - 1) * L.gapX;
    const left = (config_1.DESIGN_WIDTH - gridW) / 2;
    for (let k = 0; k < exports.CATS_PER_PAGE; k++) {
        const i = start + k;
        if (i >= config_1.CAT_KINDS.length)
            break;
        const col = k % L.cols;
        const row = Math.floor(k / L.cols);
        const x = left + col * (L.cellW + L.gapX);
        const y = L.top + row * (L.cellH + L.gapY);
        const kind = config_1.CAT_KINDS[i];
        const owned = s.catCounts[i] || 0;
        roundRect(ctx, x, y, L.cellW, L.cellH, 12);
        ctx.fillStyle = owned > 0 ? '#FFF1E8' : 'rgba(91,75,72,0.05)';
        ctx.fill();
        const cx = x + L.cellW / 2;
        const cy = y + 30;
        if (owned > 0) {
            drawCatFace(ctx, cx, cy, 17, kind.body, kind.ear);
        }
        else {
            ctx.beginPath();
            ctx.setLineDash([3, 3]);
            ctx.arc(cx, cy, 15, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(91,75,72,0.22)';
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(91,75,72,0.30)';
            ctx.font = 'bold 17px -apple-system, sans-serif';
            ctx.fillText('?', cx, cy + 6);
        }
        ctx.textAlign = 'center';
        ctx.fillStyle = owned > 0 ? '#5B4B48' : 'rgba(91,75,72,0.32)';
        ctx.font = '11px -apple-system, sans-serif';
        ctx.fillText(kind.name, cx, y + 62);
        ctx.fillStyle = owned >= config_1.CAT_CAP_PER_KIND ? '#FB923C' : 'rgba(91,75,72,0.42)';
        ctx.font = 'bold 10px -apple-system, sans-serif';
        ctx.fillText(`${owned}/${config_1.CAT_CAP_PER_KIND}`, cx, y + 80);
    }
    if (exports.CAT_HOUSE_PAGES > 1) {
        drawArrow(ctx, L.prevBtn, page > 0 ? '#5B4B48' : 'rgba(91,75,72,0.18)', -1);
        drawArrow(ctx, L.nextBtn, page < exports.CAT_HOUSE_PAGES - 1 ? '#5B4B48' : 'rgba(91,75,72,0.18)', 1);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(91,75,72,0.55)';
        ctx.font = '12px -apple-system, sans-serif';
        ctx.fillText(`${page + 1} / ${exports.CAT_HOUSE_PAGES}`, config_1.DESIGN_WIDTH / 2, L.prevBtn.y + 22);
    }
    const up = catHouseButtonRect(L.uploadBtn);
    roundRect(ctx, up.x, up.y, up.w, up.h, 22);
    ctx.fillStyle = '#FB923C';
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('换成我的猫', config_1.DESIGN_WIDTH / 2, up.y + up.h / 2 + 1);
    const cl = catHouseButtonRect(L.closeBtn);
    roundRect(ctx, cl.x, cl.y, cl.w, cl.h, 22);
    ctx.fillStyle = 'rgba(91,75,72,0.10)';
    ctx.fill();
    ctx.fillStyle = '#5B4B48';
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.fillText('收起', config_1.DESIGN_WIDTH / 2, cl.y + cl.h / 2 + 1);
    ctx.restore();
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
function hitStartButton(x, y, wide = false) {
    const bw = wide ? 214 : 168;
    const bh = 50;
    const bx = (config_1.DESIGN_WIDTH - bw) / 2;
    const by = config_1.DESIGN_HEIGHT / 2 + 30;
    return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
}

});

window.__loadGame();
