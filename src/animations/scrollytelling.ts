import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * 初始化 Lenis 平滑滾動與 GSAP ScrollTrigger 電影式分鏡
 */
export function initScrollytelling(): void {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Act 1: Hero 進場與雙熊微浮動
  gsap.from('.hero-badge, .hero-title, .hero-subtitle', {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.14,
    ease: 'power3.out'
  });

  gsap.to('.bear-logic', {
    y: -6,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.hero-prop', {
    y: -8,
    duration: 2.2,
    stagger: 0.4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.pillar-art', {
    y: -5,
    duration: 2.8,
    stagger: 0.35,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  gsap.to('.bear-empathy', {
    y: 6,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  // Act 2: 三大核心維度卡片依序顯影
  gsap.from('.pillar-card', {
    scrollTrigger: {
      trigger: '#act-pillars',
      start: 'top 75%'
    },
    y: 36,
    opacity: 0,
    duration: 0.8,
    stagger: 0.16,
    ease: 'power2.out'
  });

  // Act 3: 雙熊視角左右對向進場
  gsap.from('.dual-pane-logic', {
    scrollTrigger: {
      trigger: '#act-dual',
      start: 'top 75%'
    },
    x: -40,
    opacity: 0,
    duration: 0.85,
    ease: 'power2.out'
  });

  gsap.from('.dual-pane-empathy', {
    scrollTrigger: {
      trigger: '#act-dual',
      start: 'top 75%'
    },
    x: 40,
    opacity: 0,
    duration: 0.85,
    ease: 'power2.out'
  });

  // Act 5: 終幕收斂進場
  gsap.from('.outro-inner', {
    scrollTrigger: {
      trigger: '#act-outro',
      start: 'top 80%'
    },
    y: 30,
    opacity: 0,
    duration: 0.9,
    ease: 'power2.out'
  });
}
