'use strict';

const CONFIG = {
    eventStart: '2027-01-03T10:30:00+05:30',
    mapQuery: 'TICC Convention Centre, Greenfield Stadium, Karyavattom, Thiruvananthapuram',
    // WhatsApp number for RSVPs, country code first, digits only.
    rsvpPhone: '919074927275',
};

const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= Botanical art (SVG, generated once) ================= */
const rng = (a) => () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const OLIVES = ['#8A9A5B', '#7C8B4E', '#9AA86A', '#6F7F43', '#A9B67E'];
const BLOOMS = ['#F7C6D3', '#E4D4F4', '#FBE3EA', '#D8C5EE', '#F4B8C9'];
const f = (n) => n.toFixed(1);
const pick = (arr, r) => arr[Math.floor(r() * arr.length)];
const deg = (rad) => rad * 180 / Math.PI;

const leaf = (x, y, a, len, fill) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${(len / 46).toFixed(3)})"><path d="M0 0C9-11 30-13 46 0 30 13 9 11 0 0Z" fill="${fill}"/><path d="M3 0H40" stroke="#fff" stroke-opacity=".3" stroke-width="1.2"/></g>`;

const berry = (x, y, a, r) => {
    const rad = a * Math.PI / 180, ex = x + Math.cos(rad) * 15, ey = y + Math.sin(rad) * 15, s = 4 + r() * 1.6;
    return `<path d="M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}" stroke="#7A6A47" stroke-width="1.2" fill="none"/><circle cx="${f(ex)}" cy="${f(ey)}" r="${s.toFixed(1)}" fill="#7A3E6B"/><circle cx="${f(ex - 1.3)}" cy="${f(ey - 1.4)}" r="1.2" fill="#fff" fill-opacity=".35"/>`;
};

const bloom = (x, y, s, color, rot) => {
    let petals = '';
    for (let k = 0; k < 5; k++) petals += `<ellipse cx="0" cy="-6" rx="4" ry="6.2" transform="rotate(${k * 72})"/>`;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s.toFixed(2)})"><g fill="${color}" fill-opacity=".96" stroke="#fff" stroke-opacity=".5" stroke-width=".5">${petals}</g><circle r="2" fill="#C9A45C"/></g>`;
};

const bez = (p, t) => {
    const u = 1 - t;
    return [0, 1].map((i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]);
};
const bezD = (p, t) => {
    const u = 1 - t;
    return [0, 1].map((i) => 3 * u * u * (p[1][i] - p[0][i]) + 6 * u * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]));
};

function decorate(p, n, sc, r, P) {
    P.stems.push(`<path d="M${p[0][0]} ${p[0][1]}C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}" fill="none" stroke="#7A6A47" stroke-width="${(2.6 * sc + .6).toFixed(1)}" stroke-linecap="round"/>`);
    for (let i = 1; i <= n; i++) {
        const t = .08 + .92 * i / n;
        const [x, y] = bez(p, t), [dx, dy] = bezD(p, t), ang = deg(Math.atan2(dy, dx));
        const side = i % 2 ? 1 : -1, len = (50 - 24 * t) * sc * (.85 + r() * .3);
        P.leaves.push(leaf(x, y, ang + side * (34 + r() * 22), len, pick(OLIVES, r)));
        if (i % 2 === 0 || r() > .6) P.leaves.push(leaf(x, y, ang - side * (38 + r() * 20), len * .9, pick(OLIVES, r)));
        if (i % 3 === 0) P.berries.push(berry(x, y, ang + side * 75, r));
        if (i % 2 === 1 || i === n) {
            const o = (ang + 90 * side) * Math.PI / 180;
            P.blooms.push(bloom(x + Math.cos(o) * 10, y + Math.sin(o) * 10, (.8 + r() * .5) * Math.max(sc, .8), pick(BLOOMS, r), r() * 72));
        }
    }
    const [dx, dy] = bezD(p, 1);
    P.leaves.push(leaf(p[3][0], p[3][1], deg(Math.atan2(dy, dx)), 34 * sc, OLIVES[0]));
}

function branch(seed, flip) {
    const r = rng(seed), P = { stems: [], leaves: [], berries: [], blooms: [] };
    decorate([[8, 408], [70, 280], [150, 190], [300, 24]], 15, 1, r, P);
    decorate([[70, 300], [120, 305], [185, 290], [250, 250]], 8, .82, r, P);
    decorate([[156, 187], [150, 150], [140, 110], [130, 62]], 6, .74, r, P);
    decorate([[218, 115], [240, 130], [270, 140], [305, 128]], 4, .62, r, P);
    const body = P.stems.join('') + P.leaves.join('') + P.berries.join('') + P.blooms.join('');
    const g = flip ? `<g transform="rotate(180 160 210)">${body}</g>` : body;
    return `<svg viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${g}</svg>`;
}

function wreath() {
    const r = rng(7), cx = 120, cy = 120, R = 102, N = 26;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#B8975A" stroke-opacity=".5" stroke-width="1"/>`;
    const berries = [], blooms = [];
    for (let i = 0; i < N; i++) {
        const th = i / N * Math.PI * 2, x = cx + R * Math.cos(th), y = cy + R * Math.sin(th), a = deg(th) + 90;
        s += leaf(x, y, a - 36, 24 + r() * 8, pick(OLIVES, r));
        s += leaf(x, y, a + 36, 20 + r() * 8, pick(OLIVES, r));
        if (i % 4 === 2) berries.push(berry(x, y, a - 70, r));
        if (i % 6 === 0) blooms.push(bloom(x, y, .62, pick(BLOOMS, r), r() * 72));
    }
    return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" focusable="false">${s}${berries.join('')}${blooms.join('')}</svg>`;
}

function buildArt() {
    const cache = {};
    document.querySelectorAll('[data-branch]').forEach((el) => {
        const key = el.dataset.branch;
        if (!cache[key]) { const [seed, flip] = key.split(':'); cache[key] = branch(+seed, flip === 'flip'); }
        el.innerHTML = cache[key];
    });
    const w = $('.seal__wreath');
    if (w) w.innerHTML = wreath();
}

/* ================= Intro ================= */
function initIntro(onOpen, onTap) {
    const intro = $('#intro');
    const open = () => {
        if (intro.classList.contains('open')) return;
        intro.classList.add('open');
        if (onTap) onTap(); // inside the user gesture, so mobile browsers allow audio
        setTimeout(() => { document.body.classList.remove('is-locked'); onOpen(); }, 600);
        setTimeout(() => intro.classList.add('done'), 1900);
    };
    intro.addEventListener('click', open);
    intro.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
}

/* ================= Reveal on scroll ================= */
function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
}

/* ================= Scroll: progress bar + hero parallax ================= */
function initScroll() {
    const bar = $('#progressBar'), hero = $('.hero');
    let ticking = false;
    const update = () => {
        const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
        if (!reduceMotion && y < window.innerHeight * 1.2) hero.style.setProperty('--sy', y.toFixed(0));
        ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
}

/* ================= Falling petals (canvas, capped, light) ================= */
function initPetals() {
    if (reduceMotion) return;
    const cv = $('#petals'), ctx = cv.getContext('2d');
    const COLORS = ['#F7C8D4', '#E6D6F5', '#FBE3EA', '#D9C6EE', '#F3B9C9'];
    let W = 0, H = 0, running = true;
    const petals = [];

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth; H = window.innerHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (p, initial) => {
        p.x = Math.random() < .7 ? W * (.5 + Math.random() * .5) : Math.random() * W;
        p.y = initial ? Math.random() * H : -20 - Math.random() * 60;
        p.vy = 26 + Math.random() * 34;
        p.vx = -(6 + Math.random() * 16);
        p.size = 5 + Math.random() * 6;
        p.rot = Math.random() * 6.28;
        p.vr = (Math.random() - .5) * 2.2;
        p.amp = 10 + Math.random() * 22;
        p.freq = .8 + Math.random() * .9;
        p.phase = Math.random() * 6.28;
        p.flip = Math.random() * 6.28;
        p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        p.alpha = .6 + Math.random() * .3;
        return p;
    };

    const count = W < 600 ? 14 : 24;
    for (let i = 0; i < count; i++) petals.push(spawn({}, true));

    let last = performance.now();
    const frame = (now) => {
        if (!running) return;
        const dt = Math.min((now - last) / 1000, .05);
        last = now;
        ctx.clearRect(0, 0, W, H);
        for (const p of petals) {
            p.y += p.vy * dt; p.x += p.vx * dt; p.phase += p.freq * dt; p.rot += p.vr * dt; p.flip += 1.6 * dt;
            if (p.y > H + 24 || p.x < -40) spawn(p, false);
            const sx = p.x + Math.sin(p.phase) * p.amp * .12;
            ctx.save();
            ctx.translate(sx, p.y);
            ctx.rotate(p.rot);
            ctx.scale(1, .55 + Math.abs(Math.cos(p.flip)) * .45);
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(-p.size, 0);
            ctx.quadraticCurveTo(0, -p.size * .95, p.size, 0);
            ctx.quadraticCurveTo(0, p.size * .95, -p.size, 0);
            ctx.fill();
            ctx.restore();
        }
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
        if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
}

/* ================= Countdown ================= */
function initCountdown() {
    const els = { d: $('#cdDays'), h: $('#cdHours'), m: $('#cdMins'), s: $('#cdSecs') };
    const target = new Date(CONFIG.eventStart).getTime();
    const shown = {};
    const set = (k, v) => {
        const t = String(v).padStart(2, '0');
        if (shown[k] !== t) { shown[k] = t; els[k].textContent = t; }
    };
    let timer;
    const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) {
            clearInterval(timer);
            $('#cd').hidden = true;
            $('#cdDone').hidden = false;
            return;
        }
        set('d', Math.floor(diff / 864e5));
        set('h', Math.floor(diff % 864e5 / 36e5));
        set('m', Math.floor(diff % 36e5 / 6e4));
        set('s', Math.floor(diff % 6e4 / 1e3));
    };
    tick();
    timer = setInterval(tick, 1000);
}

/* ================= Calendar (January 2027) ================= */
function initCalendar() {
    const grid = $('#calDays');
    const lead = new Date(2027, 0, 1).getDay();
    const days = 31;
    let html = '';
    for (let i = 0; i < lead; i++) html += '<div class="day day--off" aria-hidden="true"></div>';
    for (let d = 1; d <= days; d++) {
        html += d === 3
            ? '<div class="day is-date" role="gridcell" aria-label="Sunday 3 January 2027, wedding day">3</div>'
            : `<div class="day" role="gridcell">${d}</div>`;
    }
    grid.innerHTML = html;

    $('#addToCal').addEventListener('click', () => {
        const pad = (n) => String(n).padStart(2, '0');
        const n = new Date();
        const stamp = `${n.getUTCFullYear()}${pad(n.getUTCMonth() + 1)}${pad(n.getUTCDate())}T${pad(n.getUTCHours())}${pad(n.getUTCMinutes())}${pad(n.getUTCSeconds())}Z`;
        const esc = (s) => s.replace(/[\\;,]/g, (c) => '\\' + c);
        const ics = [
            'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mathew and Anjana//Wedding//EN', 'CALSCALE:GREGORIAN',
            'BEGIN:VEVENT',
            'UID:mathew-anjana-20270103@wedding',
            `DTSTAMP:${stamp}`,
            'DTSTART:20270103T050000Z',
            'DTEND:20270103T093000Z',
            'SUMMARY:' + esc('Wedding of Mathew & Anjana'),
            'LOCATION:' + esc('TICC, Greenfield Stadium, Karyavattom, Thiruvananthapuram'),
            'DESCRIPTION:' + esc("Ceremony 10:30 AM at St. Mary's and St. Jude Orthodox Syrian Church, Menamkulam, Kazhakuttam. Reception 12:30 PM onwards at TICC, Greenfield Stadium, Karyavattom."),
            'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM',
            'END:VEVENT', 'END:VCALENDAR',
        ].join('\r\n');
        const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
        const a = Object.assign(document.createElement('a'), { href: url, download: 'Mathew-Anjana-Wedding.ics' });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
}

/* ================= Map + directions (TICC only) ================= */
function initMap() {
    const q = encodeURIComponent(CONFIG.mapQuery);
    $('#mapFrame').src = `https://www.google.com/maps?q=${q}&output=embed`;
    $('#directionsBtn').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

/* ================= Lightbox ================= */
function initLightbox() {
    const lb = $('#lightbox'), img = $('img', lb);
    let list = [], idx = 0, startX = 0;
    const show = (i) => {
        idx = (i + list.length) % list.length;
        img.src = list[idx].dataset.full;
        img.alt = $('img', list[idx])?.alt || '';
    };
    const open = (el) => {
        list = [...document.querySelectorAll(`[data-lightbox="${el.dataset.lightbox}"]`)];
        lb.classList.toggle('single', list.length < 2);
        show(list.indexOf(el));
        lb.hidden = false;
        document.body.classList.add('lb-open');
    };
    const close = () => { lb.hidden = true; img.removeAttribute('src'); document.body.classList.remove('lb-open'); };

    document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-lightbox]');
        if (t) return open(t);
        if (lb.hidden) return;
        if (e.target === lb || e.target.closest('.lb__close')) close();
        else if (e.target.closest('.lb__prev')) show(idx - 1);
        else if (e.target.closest('.lb__next')) show(idx + 1);
    });
    document.addEventListener('keydown', (e) => {
        if (lb.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') show(idx - 1);
        if (e.key === 'ArrowRight') show(idx + 1);
    });
    lb.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50 && list.length > 1) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
}

/* ================= RSVP (opens WhatsApp with a prefilled message) ================= */
function initRSVP() {
    const form = $('#rsvpForm'), status = $('#rsvpStatus');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        if (!name) { status.textContent = 'Please enter your name.'; form.name.focus(); return; }
        const yes = form.attending.value === 'yes';
        const msg = yes
            ? `Hello! This is ${name}. I will be joining the wedding of Mathew & Anjana on 3 January 2027 Congratulations!`
            : `Hello! This is ${name}. I'm sorry, I won't be able to join the wedding of Mathew & Anjana on 3 January 2027, but we are sending our love and blessings.`;
        window.open(`https://wa.me/${CONFIG.rsvpPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        status.textContent = yes ? 'Thank you! We cannot wait to celebrate with you.' : 'Thank you for letting us know. You will be missed.';
    });
}

/* ================= Music (soft generative piano-pad, no audio file; volume follows the phone) ================= */
function initMusic() {
    const btn = $('#music');
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return { start() {}, reveal() {} };
    let ctx, master, bus, timer, on = false, nextT = 0, bar = 0;
    const BEAT = .78;
    const CHORDS = [
        [130.81, 261.63, 329.63, 392.00, 493.88],   // Cmaj7
        [110.00, 220.00, 261.63, 329.63, 392.00],   // Am7
        [87.31, 174.61, 261.63, 329.63, 440.00],    // Fmaj7 (add6)
        [98.00, 196.00, 246.94, 293.66, 392.00],    // G
    ];
    const ARP = [1, 2, 3, 4, 3, 2, 3, 4];

    const tone = (f, t, dur, vol, attack, type = 'sine') => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + attack);
        g.gain.exponentialRampToValueAtTime(.0001, t + dur);
        o.connect(g); g.connect(bus);
        o.start(t); o.stop(t + dur + .1);
    };
    const schedule = () => {
        while (nextT < ctx.currentTime + 1.2) {
            const ch = CHORDS[bar % CHORDS.length];
            tone(ch[0], nextT, BEAT * 4.4, .16, .5);                        // bass
            [1, 2, 3].forEach((i) => tone(ch[i], nextT, BEAT * 4.6, .05, 1.2)); // pad
            ARP.forEach((n, i) => tone(ch[n] * 2, nextT + i * BEAT / 2, 1.8, .07 + (i % 4 ? 0 : .03), .015));
            nextT += BEAT * 4; bar++;
        }
    };
    const build = () => {
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = 0;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
        bus = ctx.createGain();
        const dly = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain();
        dly.delayTime.value = BEAT * .75; fb.gain.value = .38; wet.gain.value = .4;
        bus.connect(lp); bus.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(lp);
        lp.connect(master); master.connect(ctx.destination);
    };
    const play = () => {
        if (!ctx) build();
        ctx.resume();
        if (!on) { nextT = ctx.currentTime + .1; on = true; }
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(.6, ctx.currentTime, .8);
        schedule(); clearInterval(timer); timer = setInterval(schedule, 400);
        set(true);
    };
    const stop = () => {
        on = false; clearInterval(timer);
        if (ctx) { master.gain.setTargetAtTime(0, ctx.currentTime, .25); setTimeout(() => { if (!on) ctx.suspend(); }, 1200); }
        set(false);
    };
    const set = (v) => { btn.setAttribute('aria-pressed', v); btn.setAttribute('aria-label', v ? 'Turn music off' : 'Turn music on'); };

    btn.addEventListener('click', () => (on ? stop() : play()));
    document.addEventListener('visibilitychange', () => {
        if (!ctx || !on) return;
        if (document.hidden) { clearInterval(timer); ctx.suspend(); }
        else { ctx.resume(); nextT = ctx.currentTime + .1; timer = setInterval(schedule, 400); }
    });
    return { start: play, reveal() { btn.hidden = false; } };
}

/* ================= Boot ================= */
document.addEventListener('DOMContentLoaded', () => {
    buildArt();
    initCountdown();
    initCalendar();
    initMap();
    initLightbox();
    initRSVP();
    initScroll();
    const music = initMusic();
    initIntro(() => { initReveal(); initPetals(); music.reveal(); }, () => music.start());
});
