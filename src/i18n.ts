// Supported locales
export type Locale = 'ko' | 'en';

/** Derive locale from URL pathname. English lives under /en/. */
export function getLang(url: URL): Locale {
  return url.pathname.startsWith('/en') ? 'en' : 'ko';
}

/**
 * Given a Korean URL, return the equivalent English URL and vice-versa.
 * Used by the language switcher in the header.
 */
export function getAlternateUrl(currentPath: string, targetLang: Locale): string {
  const clean = currentPath.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  if (targetLang === 'en') {
    // ko → en: prepend /en (404 has no /en/404 page, route to /en)
    if (clean === '/' || clean === '/404') return '/en';
    return '/en' + clean;
  } else {
    // en → ko: strip /en prefix
    if (clean === '/en') return '/';
    return clean.replace(/^\/en/, '') || '/';
  }
}

// ─── UI string dictionary ────────────────────────────────────────────────────

const ui = {
  ko: {
    // Header nav
    'nav.category.games': '게임',
    'nav.category.tests': '심리·운세',
    'nav.category.tools': '방송 도구',
    'nav.marble': '구슬 룰렛',
    'nav.sword_enhance': '무기 강화 (+20강)',
    'nav.reaction_test': '피지컬 나이 판독기',
    'nav.typing_test': '타자 피지컬 판독기',
    'nav.mine_gems': '지뢰 보석 캐기',
    'nav.blind_timer': '인간 스톱워치 (7.77초)',
    'nav.spot_odd': '매의 눈 (틀린글자·색감)',
    'nav.three_sec_quiz': '3초 순발력 퀴즈',
    'nav.block_blast': '블록 블라스트',
    'nav.arrow_jump': '화살 점프',
    'nav.sand_drop': '모래 드롭',
    'nav.sand_suika': '모래 드롭',
    'nav.roulette': '돌림판',
    'nav.ladder': '사다리타기',
    'nav.drinking_marble': '주루마블',
    'nav.stream_doodle': '스트림 두들',
    'nav.stream_emoji': '스트림 이모지',
    'nav.soundboard': '효과음 키패드',
    'nav.ai_music_quiz': 'AI 노래 퀴즈',
    'nav.guide': '치지직 가이드',
    'nav.creators': '크리에이터 쇼케이스',
    'nav.mbti': 'MBTI 검사',
    'nav.fortune': '오늘의 운세',
    'nav.schedule': '방송 편성표',
    'nav.bzzk': '검지직',
    'nav.talk': '방송 토크 뉴스',
    'nav.chzzk_downloader': '치지직·유튜브 다운로더',
    'nav.sound.on': '소리 켜기',
    'nav.sound.off': '소리 끄기',
    'nav.lang.label': 'EN',
    'nav.lang.title': 'Switch to English',

    // Footer
    'footer.desc': '에러레저는 치지직(CHZZK), SOOP(아프리카TV), 유튜브 라이브 스트리머와 시청자를 위한 무료 방송용 인터랙티브 웹게임 플랫폼입니다. 언제 어디서나 간편하게 띄워 생방송 텐션을 올려보세요.',
    'footer.badge': '⚡ 100% 무료 • 방송 송출 및 상업적 이용 허용',
    'footer.category.games': '인기 게임',
    'footer.category.tests': '심리 & 운세',
    'footer.category.tools': '방송 유틸리티',
    'footer.category.support': '고객지원 & 안내',
    'footer.tools.title': '추천 방송 도구',
    'footer.tools.guide': '📖 치지직 스트리머 가이드',
    'footer.tools.creators': '🎨 크리에이터 쇼케이스 (준비중)',
    'footer.tools.schedule': '📅 방송 편성표',
    'footer.tools.mbti': '🧠 MBTI 성격 검사',
    'footer.tools.bzzk': '🛡️ 검지직 레이더',
    'footer.tools.talk': '📰 방송 토크 뉴스',
    'footer.tools.chzzk_downloader': '📥 치지직·유튜브 다운로더',
    'footer.tools.drinking_marble': '🌸 주루마블',
    'footer.tools.stream_doodle': '🎨 스트림 두들 (GIF)',
    'footer.tools.stream_emoji': '🎬 스트림 이모지 (이모티콘)',
    'footer.tools.soundboard': '🔊 효과음 키패드',
    'footer.tools.ai_music_quiz': '🎧 AI 노래 퀴즈',
    'footer.tools.roulette': '🎡 돌림판 룰렛',
    'footer.tools.marble': '🔮 구슬 레이스',
    'footer.tools.sword_enhance': '🗡️ 무기 강화 (+20강)',
    'footer.tools.reaction_test': '⚡ 피지컬 나이 판독기',
    'footer.tools.typing_test': '⌨️ 타자 피지컬 판독기',
    'footer.tools.mine_gems': '💣 지뢰 보석 캐기',
    'footer.tools.blind_timer': '⏱️ 인간 스톱워치 (7.77초)',
    'footer.tools.spot_odd': '🔍 매의 눈 (틀린글자·색감)',
    'footer.tools.three_sec_quiz': '🗣️ 3초 순발력 퀴즈',
    'footer.tools.block_blast': '🧩 블록 블라스트',
    'footer.tools.arrow_jump': '🏹 화살 점프',
    'footer.tools.sand_drop': '🍉 모래 드롭',
    'footer.tools.sand_suika': '🍉 모래 드롭',
    'footer.tools.ladder': '🪜 사다리타기',
    'footer.tools.fortune': '✨ 오늘의 운세',
    'footer.support.title': '고객지원 & 안내',
    'footer.support.privacy': '개인정보처리방침',
    'footer.support.terms': '이용약관',
    'footer.support.about': '서비스 소개',
    'footer.support.contact': '문의하기',
    'footer.copyright': '에러레저 (ErrorLedger). All rights reserved. 방송인을 위한 무료 인터랙티브 도구.',

    // Game layout
    'game.guide.toggle': '📖 상세 가이드 및 FAQ 보기',
    'game.tips.title': '방송 안내 & 조작법',
    'game.faq.title': '자주 묻는 질문 (FAQ)',
    'game.fullscreen': '⛶ 전체화면',

    // Page common
    'page.home.title': '홈',
  },
  en: {
    // Header nav
    'nav.category.games': 'Games',
    'nav.category.tests': 'Tests & Fortune',
    'nav.category.tools': 'Stream Tools',
    'nav.marble': 'Marble Roulette',
    'nav.sword_enhance': '+20 Sword Enhancer',
    'nav.reaction_test': 'Physical Age Test',
    'nav.typing_test': 'Typing Age Test',
    'nav.mine_gems': 'Mine Gems: Cash Out',
    'nav.blind_timer': '7.77s Blind Timer',
    'nav.spot_odd': 'Spot the Odd (Eagle Eye)',
    'nav.three_sec_quiz': '3-Second Quiz',
    'nav.block_blast': 'Block Blast!',
    'nav.arrow_jump': 'Arrow Climber',
    'nav.sand_drop': 'Sand Drop',
    'nav.sand_suika': 'Sand Drop',
    'nav.roulette': 'Spin Wheel',
    'nav.ladder': 'Ladder Game',
    'nav.drinking_marble': 'Blossom Board',
    'nav.stream_doodle': 'Stream Doodle',
    'nav.stream_emoji': 'Stream Emoji',
    'nav.soundboard': 'Soundboard',
    'nav.ai_music_quiz': 'AI Music Quiz',
    'nav.guide': 'Chzzk Guide',
    'nav.creators': 'Creators Showcase',
    'nav.mbti': 'MBTI Test',
    'nav.fortune': 'Daily Fortune',
    'nav.schedule': 'Schedule',
    'nav.bzzk': 'Bzzk',
    'nav.talk': 'Talk News',
    'nav.chzzk_downloader': 'Chzzk & YouTube Downloader',
    'nav.sound.on': 'Unmute',
    'nav.sound.off': 'Mute',
    'nav.lang.label': '한국어',
    'nav.lang.title': '한국어로 전환',

    // Footer
    'footer.desc': 'ErrorLedger is a 100% free, browser-based interactive tool platform for live streamers on Twitch, YouTube, CHZZK, and SOOP — no install, no login required.',
    'footer.badge': '⚡ 100% Free • Free for Streams & Monetization',
    'footer.category.games': 'Games',
    'footer.category.tests': 'Tests & Fortune',
    'footer.category.tools': 'Stream Utilities',
    'footer.category.support': 'Support & Info',
    'footer.tools.title': 'Stream Tools',
    'footer.tools.guide': '📖 Chzzk Streamer Guide',
    'footer.tools.creators': '🎨 Creators Showcase (Soon)',
    'footer.tools.schedule': '📅 Stream Schedule',
    'footer.tools.mbti': '🧠 MBTI Personality Test',
    'footer.tools.bzzk': '🛡️ Bzzk Stream Radar',
    'footer.tools.talk': '📰 Broadcast Talk News',
    'footer.tools.chzzk_downloader': '📥 Chzzk & YouTube Downloader',
    'footer.tools.drinking_marble': '🌸 Blossom Board',
    'footer.tools.stream_doodle': '🎨 Stream Doodle (GIF)',
    'footer.tools.stream_emoji': '🎬 Stream Emoji (Emotes)',
    'footer.tools.soundboard': '🔊 Soundboard',
    'footer.tools.ai_music_quiz': '🎧 AI Music Quiz',
    'footer.tools.roulette': '🎡 Spin Wheel Roulette',
    'footer.tools.marble': '🔮 Marble Race Roulette',
    'footer.tools.sword_enhance': '🗡️ +20 Sword Enhancer',
    'footer.tools.reaction_test': '⚡ Physical Age Test',
    'footer.tools.typing_test': '⌨️ Typing Age Test',
    'footer.tools.mine_gems': '💣 Mine Gems: Cash Out',
    'footer.tools.blind_timer': '⏱️ 7.77s Blind Timer',
    'footer.tools.spot_odd': '🔍 Spot the Odd (Eagle Eye)',
    'footer.tools.three_sec_quiz': '🗣️ 3-Second Quiz',
    'footer.tools.block_blast': '🧩 Block Blast!',
    'footer.tools.arrow_jump': '🏹 Arrow Climber',
    'footer.tools.sand_drop': '🍉 Sand Drop',
    'footer.tools.sand_suika': '🍉 Sand Drop',
    'footer.tools.ladder': '🪜 Ghost Leg Ladder',
    'footer.tools.fortune': '✨ Daily Fortune',
    'footer.support.title': 'Support & Info',
    'footer.support.privacy': 'Privacy Policy',
    'footer.support.terms': 'Terms of Use',
    'footer.support.about': 'About ErrorLedger',
    'footer.support.contact': 'Contact Us',
    'footer.copyright': 'ErrorLedger. All rights reserved. Free interactive tools for streamers.',

    // Game layout
    'game.guide.toggle': '📖 Full Guide & FAQ',
    'game.tips.title': 'How to Play & Tips',
    'game.faq.title': 'Frequently Asked Questions',
    'game.fullscreen': '⛶ Fullscreen',

    // Page common
    'page.home.title': 'Home',
  }
} as const;

type UiKey = keyof typeof ui['ko'];

/** Translate a UI key for the given locale. Falls back to Korean if missing. */
export function t(lang: Locale, key: UiKey): string {
  return (ui[lang] as Record<string, string>)[key] ?? (ui['ko'] as Record<string, string>)[key] ?? key;
}

/** Return the canonical Korean URL for this page (strips /en prefix). */
export function getKoUrl(siteBase: string, currentPath: string): string {
  const clean = currentPath.replace(/\/$/, '') || '/';
  const koPath = clean.startsWith('/en') ? (clean.replace(/^\/en/, '') || '/') : clean;
  return new URL(koPath, siteBase).href;
}

/** Return the canonical English URL for this page (adds /en prefix). */
export function getEnUrl(siteBase: string, currentPath: string): string {
  const clean = currentPath.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const koPath = clean.startsWith('/en') ? (clean.replace(/^\/en/, '') || '/') : clean;
  const enPath = koPath === '/' || koPath === '/404' ? '/en' : '/en' + koPath;
  return new URL(enPath, siteBase).href;
}
