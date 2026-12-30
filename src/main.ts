import './styles/main.css';
import {
  BearMood,
  createBearAvatarSvg,
  createDualGroupSvg,
  createHeroStageSvg,
} from './components/dualBearSvg';
import { initScrollytelling } from './animations/scrollytelling';

const MOOD_CYCLE: BearMood[] = ['default', 'happy', 'sigh', 'shock'];

const BEAR_MOOD_CONTENT: Record<
  'logic' | 'empathy',
  Record<BearMood, { label: string; quote: string; note: string }>
> = {
  logic: {
    default: {
      label: '一般 · 點擊卡片切換',
      quote: '習慣從系統架構、商業模型與賽局理論切入，專注拆解「事情為什麼會這樣運作」。',
      note: '把情緒先放一邊，才能看見問題真正的結構與邊界。',
    },
    happy: {
      label: '開心',
      quote: '「邏輯對齊了，整個系統的底層運作瞬間通透。」',
      note: '當商業誘因與團隊邊界一致時，協作不需要靠意志力硬撐。',
    },
    sigh: {
      label: '嘆氣',
      quote: '「這需求沒有邊界，算力再強也會在無效溝通中內耗。」',
      note: '沒有明確契約與驗收標準的努力，最後往往只剩彼此消耗。',
    },
    shock: {
      label: '驚嚇',
      quote: '「等一下……這個商業模型的前提假設好像從頭就錯了！」',
      note: '當底層結構失衡時，再怎麼努力優化執行細節，都只是加速消耗資源。',
    },
  },
  empathy: {
    default: {
      label: '一般 · 點擊卡片切換',
      quote: '擅長捕捉情緒暗流、職場潛規則與心理動機，專注回應「身處其中的人該如何自處」。',
      note: '看懂人性的軟弱與算計，才能在複雜關係裡保持清醒。',
    },
    happy: {
      label: '開心',
      quote: '「看透規則之後，喝口珍奶就能繼續保持清醒了。」',
      note: '真正的成熟不是變冷漠，而是知道哪些事值得放進心裡。',
    },
    sigh: {
      label: '嘆氣',
      quote: '「大人世界的潛規則，往往就是大家心照不宣地一起演。」',
      note: '看破不說破是一種保護色，但別讓自己在配合演出中迷失。',
    },
    shock: {
      label: '驚嚇',
      quote: '「天啊，這段職場劇本的轉折比八點檔還要離譜！」',
      note: '當對方的反應完全不合常理時，背後通常藏著沒說出口的利益考量。',
    },
  },
};

function renderMoodBio(bioElement: HTMLElement | null, quote: string, note: string): void {
  if (!bioElement) return;
  bioElement.innerHTML = `<span class="dual-quote">${quote}</span><span class="dual-note">${note}</span>`;
}

function bindAvatarMoodToggle(
  cardElement: HTMLElement | null,
  avatarElement: HTMLElement,
  variant: 'logic' | 'empathy',
  moodPill: HTMLElement | null,
  bioElement: HTMLElement | null
): void {
  let moodIndex = 0;
  const target = cardElement ?? avatarElement;
  target.classList.add('is-interactive');
  target.setAttribute('title', '點擊卡片切換表情與台詞');

  const initial = BEAR_MOOD_CONTENT[variant].default;
  renderMoodBio(bioElement, initial.quote, initial.note);

  target.addEventListener('click', () => {
    moodIndex = (moodIndex + 1) % MOOD_CYCLE.length;
    const nextMood = MOOD_CYCLE[moodIndex];
    const content = BEAR_MOOD_CONTENT[variant][nextMood];

    avatarElement.innerHTML = createBearAvatarSvg(variant, nextMood);
    if (moodPill) {
      moodPill.textContent = content.label;
    }
    renderMoodBio(bioElement, content.quote, content.note);
  });
}

function mountDualBearIllustrations(): void {
  const heroStage = document.getElementById('hero-stage');
  if (heroStage) {
    heroStage.innerHTML = createHeroStageSvg();
  }

  const logicCard = document.querySelector<HTMLElement>('.dual-pane-logic');
  const logicAvatar = document.getElementById('dual-bear-logic');
  const logicMoodPill = document.getElementById('dual-mood-logic');
  const logicBio = document.getElementById('dual-bio-logic');
  if (logicAvatar) {
    logicAvatar.innerHTML = createBearAvatarSvg('logic', 'default');
    bindAvatarMoodToggle(logicCard, logicAvatar, 'logic', logicMoodPill, logicBio);
  }

  const empathyCard = document.querySelector<HTMLElement>('.dual-pane-empathy');
  const empathyAvatar = document.getElementById('dual-bear-empathy');
  const empathyMoodPill = document.getElementById('dual-mood-empathy');
  const empathyBio = document.getElementById('dual-bio-empathy');
  if (empathyAvatar) {
    empathyAvatar.innerHTML = createBearAvatarSvg('empathy', 'default');
    bindAvatarMoodToggle(empathyCard, empathyAvatar, 'empathy', empathyMoodPill, empathyBio);
  }

  const pillarBusiness = document.getElementById('pillar-art-business');
  if (pillarBusiness) {
    pillarBusiness.innerHTML = createDualGroupSvg('happy');
  }

  const pillarCareer = document.getElementById('pillar-art-career');
  if (pillarCareer) {
    pillarCareer.innerHTML = createDualGroupSvg('sigh');
  }

  const pillarHuman = document.getElementById('pillar-art-human');
  if (pillarHuman) {
    pillarHuman.innerHTML = createDualGroupSvg('shock');
  }

  const outroStage = document.getElementById('outro-stage');
  if (outroStage) {
    let isStack = true;
    outroStage.innerHTML = createDualGroupSvg('stack');
    outroStage.classList.add('is-interactive');
    outroStage.setAttribute('title', '點擊切換雙熊合照');

    outroStage.addEventListener('click', () => {
      isStack = !isStack;
      outroStage.innerHTML = createDualGroupSvg(isStack ? 'stack' : 'cuddle');
    });
  }
}

function initMobileMenu(): void {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? '✕' : '☰';
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = '☰';
    });
  });
}

function bootstrap(): void {
  try {
    mountDualBearIllustrations();
  } catch (err) {
    console.error('[DualBearChat] 雙熊 SVG 掛載失敗:', err);
  }

  try {
    initMobileMenu();
  } catch (err) {
    console.error('[DualBearChat] 手機版選單初始化失敗:', err);
  }

  try {
    initScrollytelling();
  } catch (err) {
    console.error('[DualBearChat] Scrollytelling 引擎初始化失敗:', err);
  }
}

bootstrap();
