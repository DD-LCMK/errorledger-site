// Global site metadata
export const SITE_TITLE = '에러레저 (ErrorLedger)';
export const SITE_TAGLINE = '치지직 방송 도구 & 룰렛';
export const SITE_DESCRIPTION = '스트리머를 위한 무료 방송 도구 & 아케이드 스튜디오. 검지직 48시간 치지직 제재 레이더, 18종 방송용 웹게임, 치지직 다운로더, 편성표를 무설치로 이용하세요.';
export const SITE_KEYWORDS = '치지직 다운로더, 유튜브 다운로더, 방송 편성표, 검지직, 치지직 제재 레이더, 치지직 채팅 기상도, 치지직 밴 목록, 구슬 룰렛, 마블 룰렛, 돌림판, 사다리타기, 3초 순발력 퀴즈, 매의 눈 테스트, 7.77초 블라인드 타이머, 지뢰 보석 캐기, 무기 강화 게임, 피지컬 나이 테스트, MBTI 검사, Chzzk Downloader, Stream Schedule, Bzzk Moderation Radar, Marble Roulette, ErrorLedger, 에러레저, Streamer Tools';
export const SITE_AUTHOR = '에러레저 (ErrorLedger)';
export const SITE_EMAIL = 'contact@errorledger.com';

// Public GitHub Gist Raw URL for Broadcast Talk News (/talk).
// Once you create your public Gist (`daily_talk_news.json`), paste its raw URL below
// (e.g. 'https://gist.githubusercontent.com/DD-LCMK/<GIST_ID>/raw/daily_talk_news.json').
// Leave empty ('') to use the bundled '/data/daily_talk_news.json' fallback cleanly.
export const TALK_NEWS_GIST_URL = '';

// Adsterra Display Banner Units (Adult ads disabled; isolated per-slot iframes)
export const ADSTERRA_UNITS = {
	rail160x600: {
		key: '491dd9dd2fa88cc7f03b2fcab1f83062',
		src: 'https://bauval.org/22/491dd9dd2fa88cc7f03b2fcab1f83062',
		width: 160,
		height: 600,
	},
	banner728x90: {
		key: '9da075030ba65a883d58c24eb903807c',
		src: 'https://bauval.org/22/9da075030ba65a883d58c24eb903807c',
		width: 728,
		height: 90,
	},
	banner320x50: {
		key: '108efb443b5d13cf19d2c489ceec10bc',
		src: 'https://bauval.org/22/108efb443b5d13cf19d2c489ceec10bc',
		width: 320,
		height: 50,
	},
} as const;