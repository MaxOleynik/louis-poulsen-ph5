(() => {
const motionOff = (element) => !!element.closest('[data-no-motion]');
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
const setOpen = (open) => {
nav.classList.toggle('is-open', open);
toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => {
setOpen(toggle.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', (event) => {
if (event.target.closest('a')) setOpen(false);
});
document.addEventListener('keydown', (event) => {
if (event.key === 'Escape' && nav.classList.contains('is-open')) {
setOpen(false);
toggle.focus();
}
});
}
const rig = document.querySelector('[data-benefits]');
if (rig) {
const slices = [...rig.querySelectorAll('.collage__slice')];
const collage = rig.querySelector('.collage');
const cards = rig.querySelector('.benefits__cards');
const cardList = [...rig.querySelectorAll('.benefit')];
const BASE = [0, 314, 651, 991];
const FINAL = [0, 110, 236, 352];
let scheduled = false;
let travel = 0;
let marks = [0];
let baseY = [0, 0, 0, 0];
const measure = () => {
if (!cardList.length || !collage) return;
travel = Math.max(1, cardList.at(-1).offsetTop - cardList[0].offsetTop);
marks = cardList.map((card) => card.offsetTop - cardList[0].offsetTop);
baseY = slices.map((slice) => parseFloat(getComputedStyle(slice).insetBlockStart) || 0);
rig.style.height = `${Math.round(window.innerHeight + travel)}px`;
const scene = rig.querySelector('.benefits__scene');
const board = rig.querySelector('.benefits__board');
if (scene && board) {
const contentBottom = board.offsetTop + collage.offsetTop + collage.offsetHeight;
const tail = Math.max(0, scene.offsetHeight - (contentBottom + 81));
rig.style.marginBlockEnd = `-${Math.round(tail)}px`;
}
};
const render = () => {
scheduled = false;
if (!collage || !cards) return;
const k = collage.clientWidth / 1000;
if (motionOff(rig) || window.innerWidth <= 767) {
rig.setAttribute('data-motion-off', '');
rig.style.removeProperty('height');
rig.style.removeProperty('margin-block-end');
cards.style.removeProperty('--ty');
slices.forEach((slice, i) => {
slice.style.setProperty('--y', `${((FINAL[i] * k - baseY[i])).toFixed(1)}px`);
});
return;
}
rig.removeAttribute('data-motion-off');
if (!travel) measure();
const top = rig.getBoundingClientRect().top + window.scrollY;
const p = Math.min(1, Math.max(0, (window.scrollY - top) / travel));
cards.style.setProperty('--ty', `${(-p * travel).toFixed(1)}px`);
slices.forEach((slice, i) => {
if (i === 0) return;
const from = marks[i - 1];
const to = marks[i];
const q = Math.min(1, Math.max(0, (p * travel - from) / Math.max(1, to - from)));
slice.style.setProperty('--y', `${(((FINAL[i] * k - baseY[i]) * q)).toFixed(1)}px`);
});
};
const schedule = () => {
if (scheduled) return;
scheduled = true;
requestAnimationFrame(render);
};
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', () => {
travel = 0;
schedule();
});
window.addEventListener('load', () => {
travel = 0;
schedule();
});
measure();
render();
}
const about = document.querySelector('[data-about]');
if (about) {
let frame = 0;
let range = null;
const render = () => {
frame = 0;
if (motionOff(about) || window.innerWidth <= 1023) {
about.setAttribute('data-motion-off', '');
about.style.setProperty('--shift', '0');
return;
}
about.removeAttribute('data-motion-off');
if (range === null) {
const pinEl = about.querySelector('.about__pin');
const heroEl = about.querySelector('.about__hero');
if (pinEl && heroEl) {
const pad = parseFloat(getComputedStyle(about).paddingInlineStart) || 0;
const restLeft = pinEl.getBoundingClientRect().left + heroEl.offsetLeft;
range = Math.max(0, Math.round(restLeft - pad));
about.style.setProperty('--shift-x', `-${range}px`);
}
}
const header = document.querySelector('.site-header');
const stickyTop = (header ? header.offsetHeight : 0) + 24;
const rect = about.getBoundingClientRect();
const travel = Math.max(1, rect.height - window.innerHeight);
const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / travel));
about.style.setProperty('--shift', Math.min(1, progress / 0.35).toFixed(3));
};
const request = () => {
if (!frame) frame = requestAnimationFrame(render);
};
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', () => {
range = null;
request();
});
render();
}
const spec = document.querySelector('[data-spec]');
if (spec) {
let frame = 0;
let range = null;
const render = () => {
frame = 0;
if (motionOff(spec) || window.innerWidth <= 1023) {
spec.setAttribute('data-motion-off', '');
spec.style.setProperty('--shift', '0');
return;
}
spec.removeAttribute('data-motion-off');
const box = spec.querySelector('.spec__photobox');
const hero = spec.querySelector('.spec__hero');
const head = spec.querySelector('.spec__head');
if (!box || !hero) return;
if (range === null) {
const pad = parseFloat(getComputedStyle(spec).paddingInlineStart) || 0;
range = Math.max(0, Math.round(box.getBoundingClientRect().left - pad));
spec.style.setProperty('--shift-x', `-${range}px`);
}
const header = document.querySelector('.site-header');
const stickyTop =
(header ? header.offsetHeight : 0) + 24 + (head ? head.offsetHeight : 0) + 40;
const rect = box.getBoundingClientRect();
const travel = Math.max(1, box.offsetHeight - hero.offsetHeight);
const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / travel));
spec.style.setProperty('--shift', progress.toFixed(3));
};
const request = () => {
if (!frame) frame = requestAnimationFrame(render);
};
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', () => {
range = null;
request();
});
render();
}
const story = document.querySelector('[data-story]');
if (story) {
let frame = 0;
let range = null;
const render = () => {
frame = 0;
if (motionOff(story) || window.innerWidth <= 1023) {
story.setAttribute('data-motion-off', '');
story.style.setProperty('--shift', '0');
return;
}
story.removeAttribute('data-motion-off');
const box = story.querySelector('.story__photobox');
const hero = story.querySelector('.story__hero');
if (!box || !hero) return;
if (range === null) {
const pad = parseFloat(getComputedStyle(story).paddingInlineStart) || 0;
range = Math.max(0, Math.round(box.getBoundingClientRect().left - pad));
story.style.setProperty('--shift-x', `-${range}px`);
}
const header = document.querySelector('.site-header');
const stickyTop = (header ? header.offsetHeight : 0) + 24;
const rect = story.getBoundingClientRect();
const travel = Math.max(1, rect.height - window.innerHeight);
const progress = Math.min(1, Math.max(0, (stickyTop - rect.top) / travel));
story.style.setProperty('--shift', Math.min(1, progress / 0.35).toFixed(3));
};
const request = () => {
if (!frame) frame = requestAnimationFrame(render);
};
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', () => {
range = null;
request();
});
render();
}
for (const video of document.querySelectorAll('.video__media')) {
video.muted = true;
const play = () => video.play().catch(() => {});
play();
video.addEventListener('canplay', play, { once: true });
document.addEventListener('visibilitychange', () => {
if (!document.hidden) play();
});
}
const smoothScroll = () => {
if (document.documentElement.hasAttribute('data-no-motion')) return;
const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
let target = window.scrollY;
let current = window.scrollY;
let frame = 0;
const step = () => {
const diff = target - current;
if (Math.abs(diff) < 0.5) {
current = target;
window.scrollTo(0, current);
frame = 0;
return;
}
current += diff * 0.14;
window.scrollTo(0, current);
frame = requestAnimationFrame(step);
};
const scrollToPosition = (position) => {
target = Math.min(maxScroll(), Math.max(0, position));
if (!frame) frame = requestAnimationFrame(step);
};
window.addEventListener(
'wheel',
(event) => {
if (event.ctrlKey || event.defaultPrevented) return;
if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
const scale =
event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
event.preventDefault();
scrollToPosition(target + event.deltaY * scale);
},
{ passive: false },
);
document.addEventListener('click', (event) => {
const link = event.target.closest('a[href^="#"]');
if (!link) return;
const id = link.getAttribute('href');
if (!id || id === '#') return;
const section = document.querySelector(id);
if (!section) return;
event.preventDefault();
const header = document.querySelector('.site-header');
const offset = (header ? header.offsetHeight : 0) + 12;
scrollToPosition(section.getBoundingClientRect().top + window.scrollY - offset);
});
window.addEventListener(
'scroll',
() => {
if (frame) return;
target = current = window.scrollY;
},
{ passive: true },
);
};
smoothScroll();
})();