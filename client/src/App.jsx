import React, { useState, useEffect, useRef } from 'react';
import SoundbookPage from './pages/SoundbookPage';
import ReadingScreen from './pages/ReadingScreen';
import ReadTogetherPage from './pages/ReadTogetherPage';
import InteractiveScreen from './pages/InteractiveScreen';
import BookDetailPage from './pages/BookDetailPage';
import InteractiveReadingPage from './pages/InteractiveReadingPage';

// ============================================
// 테마 컬러
// ============================================
const COLORS = {
  primary: '#FF7043',
  secondary: '#66BB6A',
  accent: '#FFAB91',
  warm: '#FFE0B2',
  bg: '#FFF8F0',
  text: '#5D4037',
  purple: '#7E57C2',
};

// ============================================
// 64개 캐릭터 풀
// ============================================
const ALL_CHARACTERS = [
  { type: 'bear', name: '곰돌이', emoji: '🐻' }, { type: 'rabbit', name: '토끼', emoji: '🐰' },
  { type: 'lion', name: '사자', emoji: '🦁' }, { type: 'fox', name: '여우', emoji: '🦊' },
  { type: 'cat', name: '고양이', emoji: '🐱' }, { type: 'dog', name: '강아지', emoji: '🐶' },
  { type: 'unicorn', name: '유니콘', emoji: '🦄' }, { type: 'penguin', name: '펭귄', emoji: '🐧' },
  { type: 'koala', name: '코알라', emoji: '🐨' }, { type: 'panda', name: '판다', emoji: '🐼' },
  { type: 'tiger', name: '호랑이', emoji: '🐯' }, { type: 'monkey', name: '원숭이', emoji: '🐵' },
  { type: 'elephant', name: '코끼리', emoji: '🐘' }, { type: 'giraffe', name: '기린', emoji: '🦒' },
  { type: 'zebra', name: '얼룩말', emoji: '🦓' }, { type: 'hippo', name: '하마', emoji: '🦛' },
  { type: 'owl', name: '부엉이', emoji: '🦉' }, { type: 'eagle', name: '독수리', emoji: '🦅' },
  { type: 'duck', name: '오리', emoji: '🦆' }, { type: 'swan', name: '백조', emoji: '🦢' },
  { type: 'flamingo', name: '플라밍고', emoji: '🦩' }, { type: 'parrot', name: '앵무새', emoji: '🦜' },
  { type: 'peacock', name: '공작새', emoji: '🦚' }, { type: 'chicken', name: '병아리', emoji: '🐤' },
  { type: 'dolphin', name: '돌고래', emoji: '🐬' }, { type: 'whale', name: '고래', emoji: '🐳' },
  { type: 'shark', name: '상어', emoji: '🦈' }, { type: 'octopus', name: '문어', emoji: '🐙' },
  { type: 'fish', name: '물고기', emoji: '🐠' }, { type: 'turtle', name: '거북이', emoji: '🐢' },
  { type: 'crab', name: '게', emoji: '🦀' }, { type: 'lobster', name: '랍스터', emoji: '🦞' },
  { type: 'butterfly', name: '나비', emoji: '🦋' }, { type: 'bee', name: '꿀벌', emoji: '🐝' },
  { type: 'ladybug', name: '무당벌레', emoji: '🐞' }, { type: 'snail', name: '달팽이', emoji: '🐌' },
  { type: 'frog', name: '개구리', emoji: '🐸' }, { type: 'dragon', name: '용', emoji: '🐲' },
  { type: 'dinosaur', name: '공룡', emoji: '🦕' }, { type: 'trex', name: '티라노', emoji: '🦖' },
  { type: 'mouse', name: '쥐', emoji: '🐭' }, { type: 'hamster', name: '햄스터', emoji: '🐹' },
  { type: 'squirrel', name: '다람쥐', emoji: '🐿️' }, { type: 'hedgehog', name: '고슴도치', emoji: '🦔' },
  { type: 'bat', name: '박쥐', emoji: '🦇' }, { type: 'sloth', name: '나무늘보', emoji: '🦥' },
  { type: 'otter', name: '수달', emoji: '🦦' }, { type: 'skunk', name: '스컹크', emoji: '🦨' },
  { type: 'raccoon', name: '너구리', emoji: '🦝' }, { type: 'badger', name: '오소리', emoji: '🦡' },
  { type: 'llama', name: '라마', emoji: '🦙' }, { type: 'camel', name: '낙타', emoji: '🐫' },
  { type: 'deer', name: '사슴', emoji: '🦌' }, { type: 'horse', name: '말', emoji: '🐴' },
  { type: 'pig', name: '돼지', emoji: '🐷' }, { type: 'cow', name: '소', emoji: '🐮' },
  { type: 'sheep', name: '양', emoji: '🐑' }, { type: 'goat', name: '염소', emoji: '🐐' },
  { type: 'rooster', name: '수탉', emoji: '🐓' }, { type: 'wolf', name: '늑대', emoji: '🐺' },
  { type: 'boar', name: '멧돼지', emoji: '🐗' }, { type: 'gorilla', name: '고릴라', emoji: '🦍' },
  { type: 'orangutan', name: '오랑우탄', emoji: '🦧' }, { type: 'seal', name: '물개', emoji: '🦭' },
];

// ============================================
// 64개 배경 풀
// ============================================
const ALL_BACKGROUNDS = [
  { place: 'forest', name: '숲속', emoji: '🌲' }, { place: 'ocean', name: '바다', emoji: '🌊' },
  { place: 'night_sky', name: '밤하늘', emoji: '🌙' }, { place: 'home', name: '집', emoji: '🏠' },
  { place: 'space', name: '우주', emoji: '🚀' }, { place: 'garden', name: '꽃밭', emoji: '🌸' },
  { place: 'mountain', name: '산', emoji: '⛰️' }, { place: 'desert', name: '사막', emoji: '🏜️' },
  { place: 'jungle', name: '정글', emoji: '🌴' }, { place: 'arctic', name: '북극', emoji: '🧊' },
  { place: 'volcano', name: '화산', emoji: '🌋' }, { place: 'waterfall', name: '폭포', emoji: '💧' },
  { place: 'cave', name: '동굴', emoji: '🕳️' }, { place: 'island', name: '섬', emoji: '🏝️' },
  { place: 'rainbow', name: '무지개', emoji: '🌈' }, { place: 'sunrise', name: '일출', emoji: '🌅' },
  { place: 'sunset', name: '일몰', emoji: '🌇' }, { place: 'aurora', name: '오로라', emoji: '🌌' },
  { place: 'castle', name: '성', emoji: '🏰' }, { place: 'palace', name: '궁전', emoji: '🏯' },
  { place: 'village', name: '마을', emoji: '🏘️' }, { place: 'farm', name: '농장', emoji: '🚜' },
  { place: 'school', name: '학교', emoji: '🏫' }, { place: 'library', name: '도서관', emoji: '📚' },
  { place: 'park', name: '공원', emoji: '🏞️' }, { place: 'playground', name: '놀이터', emoji: '🎠' },
  { place: 'circus', name: '서커스', emoji: '🎪' }, { place: 'amusement', name: '놀이공원', emoji: '🎢' },
  { place: 'zoo', name: '동물원', emoji: '🦁' }, { place: 'aquarium', name: '수족관', emoji: '🐠' },
  { place: 'museum', name: '박물관', emoji: '🏛️' }, { place: 'hospital', name: '병원', emoji: '🏥' },
  { place: 'train', name: '기차', emoji: '🚂' }, { place: 'airplane', name: '비행기', emoji: '✈️' },
  { place: 'ship', name: '배', emoji: '🚢' }, { place: 'submarine', name: '잠수함', emoji: '🤿' },
  { place: 'treehouse', name: '나무집', emoji: '🌳' }, { place: 'tent', name: '텐트', emoji: '⛺' },
  { place: 'lighthouse', name: '등대', emoji: '🗼' }, { place: 'windmill', name: '풍차', emoji: '🎐' },
  { place: 'bridge', name: '다리', emoji: '🌉' }, { place: 'tower', name: '탑', emoji: '🗽' },
  { place: 'bakery', name: '빵집', emoji: '🥐' }, { place: 'candy', name: '사탕나라', emoji: '🍭' },
  { place: 'chocolate', name: '초콜릿', emoji: '🍫' }, { place: 'icecream', name: '아이스크림', emoji: '🍦' },
  { place: 'fruit', name: '과일나라', emoji: '🍎' }, { place: 'vegetable', name: '채소밭', emoji: '🥕' },
  { place: 'cloud', name: '구름위', emoji: '☁️' }, { place: 'star', name: '별나라', emoji: '⭐' },
  { place: 'moon', name: '달나라', emoji: '🌕' }, { place: 'sun', name: '태양', emoji: '☀️' },
  { place: 'rain', name: '비오는날', emoji: '🌧️' }, { place: 'snow', name: '눈오는날', emoji: '❄️' },
  { place: 'spring', name: '봄', emoji: '🌷' }, { place: 'summer', name: '여름', emoji: '🌻' },
  { place: 'autumn', name: '가을', emoji: '🍂' }, { place: 'winter', name: '겨울', emoji: '⛄' },
  { place: 'dreamland', name: '꿈나라', emoji: '💭' }, { place: 'fairyland', name: '요정나라', emoji: '🧚' },
  { place: 'kingdom', name: '왕국', emoji: '👑' }, { place: 'underwater', name: '바닷속', emoji: '🐚' },
  { place: 'treasure', name: '보물섬', emoji: '💎' }, { place: 'magic', name: '마법나라', emoji: '✨' },
];

// ============================================
// 12개 감정 풀
// ============================================
const ALL_EMOTIONS = [
  { type: 'happy', name: '행복해요', emoji: '😊' },
  { type: 'excited', name: '신나요', emoji: '🤩' },
  { type: 'curious', name: '궁금해요', emoji: '🧐' },
  { type: 'surprised', name: '놀랐어요', emoji: '😮' },
  { type: 'shy', name: '부끄러워요', emoji: '🥰' },
  { type: 'proud', name: '뿌듯해요', emoji: '😤' },
  { type: 'sleepy', name: '졸려요', emoji: '😴' },
  { type: 'sad', name: '슬퍼요', emoji: '😢' },
  { type: 'brave', name: '용감해요', emoji: '🦸' },
  { type: 'playful', name: '놀고싶어요', emoji: '😜' },
  { type: 'peaceful', name: '평화로워요', emoji: '😌' },
  { type: 'thankful', name: '고마워요', emoji: '🙏' },
];

// ============================================
// 64개 행동 풀
// ============================================
const ALL_ACTIONS = [
  { type: 'running', name: '달리기', emoji: '🏃' }, { type: 'walking', name: '산책하기', emoji: '🚶' },
  { type: 'sleeping', name: '낮잠자기', emoji: '💤' }, { type: 'eating', name: '맛있게먹기', emoji: '🍽️' },
  { type: 'reading', name: '책읽기', emoji: '📖' }, { type: 'drawing', name: '그림그리기', emoji: '🎨' },
  { type: 'singing', name: '노래부르기', emoji: '🎤' }, { type: 'dancing', name: '춤추기', emoji: '💃' },
  { type: 'playing', name: '놀기', emoji: '🎮' }, { type: 'swimming', name: '수영하기', emoji: '🏊' },
  { type: 'flying', name: '날기', emoji: '🦅' }, { type: 'jumping', name: '점프하기', emoji: '🦘' },
  { type: 'climbing', name: '오르기', emoji: '🧗' }, { type: 'hiding', name: '숨바꼭질', emoji: '🙈' },
  { type: 'hugging', name: '안아주기', emoji: '🤗' }, { type: 'waving', name: '손흔들기', emoji: '👋' },
  { type: 'thinking', name: '생각하기', emoji: '🤔' }, { type: 'dreaming', name: '꿈꾸기', emoji: '💭' },
  { type: 'laughing', name: '웃기', emoji: '😂' }, { type: 'cooking', name: '요리하기', emoji: '🍳' },
  { type: 'gardening', name: '꽃가꾸기', emoji: '🌱' }, { type: 'fishing', name: '낚시하기', emoji: '🎣' },
  { type: 'camping', name: '캠핑하기', emoji: '🏕️' }, { type: 'cycling', name: '자전거타기', emoji: '🚴' },
  { type: 'building', name: '만들기', emoji: '🏗️' }, { type: 'helping', name: '도와주기', emoji: '🤝' },
  { type: 'sharing', name: '나누기', emoji: '🤲' }, { type: 'giving', name: '선물하기', emoji: '🎁' },
  { type: 'exploring', name: '탐험하기', emoji: '🧭' }, { type: 'discovering', name: '발견하기', emoji: '🔭' },
  { type: 'learning', name: '배우기', emoji: '📚' }, { type: 'magic', name: '마법부리기', emoji: '🪄' },
  { type: 'wishing', name: '소원빌기', emoji: '🌠' }, { type: 'celebrating', name: '축하하기', emoji: '🎉' },
  { type: 'photographing', name: '사진찍기', emoji: '📸' }, { type: 'painting', name: '색칠하기', emoji: '🖌️' },
  { type: 'planting', name: '심기', emoji: '🌺' }, { type: 'baking', name: '빵굽기', emoji: '🥧' },
  { type: 'listening', name: '음악듣기', emoji: '🎵' }, { type: 'stargazing', name: '별보기', emoji: '🌟' },
  { type: 'sliding', name: '미끄럼타기', emoji: '🛝' }, { type: 'swinging', name: '그네타기', emoji: '🎠' },
  { type: 'catching', name: '잡기놀이', emoji: '🏃‍♂️' }, { type: 'treasure', name: '보물찾기', emoji: '💎' },
  { type: 'picnic', name: '소풍가기', emoji: '🧺' }, { type: 'snowman', name: '눈사람만들기', emoji: '⛄' },
  { type: 'sandcastle', name: '모래성쌓기', emoji: '🏖️' }, { type: 'kite', name: '연날리기', emoji: '🪁' },
  { type: 'balloon', name: '풍선놀이', emoji: '🎈' }, { type: 'bubble', name: '비눗방울', emoji: '🫧' },
  { type: 'rainbow', name: '무지개찾기', emoji: '🌈' }, { type: 'cloud', name: '구름보기', emoji: '☁️' },
  { type: 'sunrise', name: '해보기', emoji: '🌅' }, { type: 'firefly', name: '반딧불이잡기', emoji: '✨' },
  { type: 'butterfly', name: '나비쫓기', emoji: '🦋' }, { type: 'flower', name: '꽃따기', emoji: '💐' },
  { type: 'berry', name: '열매따기', emoji: '🍓' }, { type: 'leaf', name: '낙엽밟기', emoji: '🍂' },
  { type: 'puddle', name: '물웅덩이', emoji: '💧' }, { type: 'mud', name: '진흙놀이', emoji: '🟤' },
  { type: 'hide', name: '나무뒤숨기', emoji: '🌳' }, { type: 'race', name: '달리기경주', emoji: '🏁' },
  { type: 'friend', name: '친구사귀기', emoji: '👫' }, { type: 'hug', name: '꼭안기', emoji: '💕' },
];

// 랜덤 선택 함수
const getRandomItems = (arr, count) => [...arr].sort(() => Math.random() - 0.5).slice(0, count);

// AI 스토리 생성 함수
const generateAIStory = (character, background, emotion, action) => {
  const templates = [
    { emotions: ['happy', 'excited', 'playful'], stories: [
      `어느 화창한 날, ${character.name}는 ${background.name}에서 ${action.name}을 하고 있었어요. 따스한 햇살이 비추는 가운데, ${character.name}의 얼굴에는 환한 미소가 가득했답니다. "오늘은 정말 최고의 하루야!"`,
      `${background.name}에는 작고 귀여운 ${character.name}가 살고 있었어요. 오늘도 ${character.name}는 신나게 ${action.name}을 하며 하루를 보냈어요. 세상에서 가장 행복한 친구였답니다.`,
    ]},
    { emotions: ['curious', 'surprised'], stories: [
      `${character.name}는 ${background.name}을 탐험하다가 신기한 것을 발견했어요! "이게 뭐지?" 고개를 갸우뚱하며 ${action.name}을 하던 ${character.name}의 눈이 반짝반짝 빛났답니다.`,
    ]},
    { emotions: ['shy', 'thankful', 'peaceful'], stories: [
      `${character.name}는 ${background.name}에서 새 친구를 만났어요. 처음엔 조금 부끄러웠지만, 함께 ${action.name}을 하면서 금세 친해졌답니다. "친구가 생겨서 정말 기뻐!"`,
    ]},
    { emotions: ['brave', 'proud'], stories: [
      `${character.name}는 ${background.name}에서 큰 도전을 시작했어요. 용기를 내서 ${action.name}을 해냈답니다! "내가 해냈어!" ${character.name}가 자랑스럽게 외쳤어요.`,
    ]},
    { emotions: ['sad', 'sleepy'], stories: [
      `하품을 하며 ${background.name}을 걷던 ${character.name}. ${action.name}을 하다가 스르르 눈이 감겼어요. 포근한 꿈나라로 떠난 ${character.name}에게 좋은 꿈이 찾아왔답니다.`,
    ]},
  ];
  const matched = templates.find(t => t.emotions.includes(emotion.type)) || templates[0];
  return matched.stories[Math.floor(Math.random() * matched.stories.length)];
};

// 그림 분석 → 스토리 생성
const analyzeDrawingAndGenerateStory = (childName) => {
  const elements = [
    { detected: '동물', stories: [`${childName}가 그린 귀여운 동물 친구가 그림 속에서 살아났어요! "안녕! 나랑 같이 놀자!" 동물 친구가 말했어요. 그렇게 둘의 신나는 모험이 시작되었답니다.`] },
    { detected: '집', stories: [`${childName}가 그린 아늑한 집에서 특별한 일이 일어났어요! 창문으로 무지개 빛이 들어오고, 집 안이 마법처럼 반짝반짝 빛났답니다.`] },
    { detected: '나무', stories: [`${childName}가 그린 나무가 살아 움직이기 시작했어요! 나뭇잎이 살랑살랑 춤을 추며 ${childName}에게 손을 흔들었답니다.`] },
    { detected: '해', stories: [`${childName}가 그린 따뜻한 해님이 방긋 웃었어요! "좋은 아침이야!" 해님의 인사에 세상이 환하게 밝아졌답니다.`] },
    { detected: '꽃', stories: [`${childName}가 그린 예쁜 꽃들이 피어났어요! 꽃들이 춤을 추며 향기로운 바람을 불어왔답니다.`] },
  ];
  const el = elements[Math.floor(Math.random() * elements.length)];
  return { text: el.stories[0], detected: el.detected };
};

// 전역 상태 훅
const useAppState = () => {
  const [logs, setLogs] = useState([]);
  const [coins, setCoins] = useState(100);
  const [stamps, setStamps] = useState(3);
  const [ownedItems, setOwnedItems] = useState([]);
  const [equippedItems, setEquippedItems] = useState({});
  
  return {
    logs, addLog: (log) => setLogs(prev => [...prev, { ...log, id: Date.now(), date: new Date().toISOString().split('T')[0] }]),
    coins, setCoins, addCoins: (amount) => setCoins(c => c + amount),
    stamps, addStamp: () => setStamps(s => s + 1),
    ownedItems, setOwnedItems, equippedItems, setEquippedItems
  };
};

// SPLASH
const SplashScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setProgress(p => { if (p >= 100) { clearInterval(i); setTimeout(onComplete, 300); return 100; } return p + 3; }), 30);
    return () => clearInterval(i);
  }, [onComplete]);
  return (
    <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${COLORS.warm}, ${COLORS.accent})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: 90, marginBottom: 16 }}>📚</div>
      <h1 style={{ fontSize: 48, color: COLORS.primary, margin: 0, fontWeight: 800 }}>꿈꾸는 책방</h1>
      <p style={{ fontSize: 16, color: COLORS.text, margin: '12px 0 35px' }}>엄마 목소리로 읽어주는 나만의 동화책</p>
      <div style={{ width: 260, height: 14, background: 'rgba(255,255,255,0.7)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.secondary})`, borderRadius: 20 }} />
      </div>
    </div>
  );
};

// LOGIN
const LoginScreen = ({ onLogin, onSignup }) => (
  <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, ${COLORS.bg}, ${COLORS.warm})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ background: 'white', borderRadius: 32, padding: '45px 60px', boxShadow: '0 20px 60px rgba(0,0,0,0.12)', textAlign: 'center' }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>📖</div>
      <h1 style={{ fontSize: 34, color: COLORS.text, margin: '0 0 8px', fontWeight: 800 }}>꿈꾸는 책방</h1>
      <p style={{ color: '#999', fontSize: 15, margin: '0 0 32px' }}>우리 아이의 첫 번째 책 친구</p>
      <button onClick={onSignup} style={{ width: '100%', padding: 16, fontSize: 18, fontWeight: 700, color: 'white', background: `linear-gradient(135deg, ${COLORS.primary}, #FF8A65)`, border: 'none', borderRadius: 16, cursor: 'pointer', marginBottom: 14 }}>🎉 새로 시작하기</button>
      <button onClick={onLogin} style={{ width: '100%', padding: 16, fontSize: 18, fontWeight: 700, color: COLORS.text, background: '#F5F5F5', border: 'none', borderRadius: 16, cursor: 'pointer' }}>이미 계정이 있어요</button>
    </div>
  </div>
);

// 온보딩 (이름 + 나이 + 캐릭터)
const OnboardingFlow = ({ onComplete, setChildData }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ childName: '', childAge: null, avatar: null });
  const avatars = ['🦁', '🐰', '🐻', '🦊', '🐼', '🐨', '🦄', '🐯'];
  const ages = [1, 2, 3, 4, 5, 6];

  if (step === 0) return (
    <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, ${COLORS.bg}, ${COLORS.warm})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>👋</div>
      <h2 style={{ fontSize: 32, color: COLORS.text, margin: '0 0 12px', fontWeight: 800 }}>환영합니다!</h2>
      <p style={{ fontSize: 16, color: '#888', margin: '0 0 40px' }}>우리 아이의 특별한 독서 여정을 시작해요</p>
      <button onClick={() => setStep(1)} style={{ padding: '16px 50px', fontSize: 18, fontWeight: 700, color: 'white', background: `linear-gradient(135deg, ${COLORS.primary}, #FF8A65)`, border: 'none', borderRadius: 20, cursor: 'pointer' }}>시작하기 →</button>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, ${COLORS.bg}, ${COLORS.warm})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 30 }}>
      <img src="/kids_icon.png" alt="아이들" style={{ width: 80, height: 80, marginBottom: 12, objectFit: 'contain' }} />
      <h2 style={{ fontSize: 24, color: COLORS.text, margin: '0 0 20px', fontWeight: 700 }}>우리 아이를 소개합니다</h2>
      
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#888', margin: '0 0 6px' }}>이름</p>
        <input type="text" placeholder="이름을 입력해줘" value={data.childName} onChange={e => setData({ ...data, childName: e.target.value })} style={{ width: 280, padding: '12px 18px', fontSize: 16, border: `3px solid ${COLORS.accent}`, borderRadius: 14, outline: 'none', textAlign: 'center' }} />
      </div>
      
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#888', margin: '0 0 6px' }}>나이</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          {ages.map(age => (
            <button key={age} onClick={() => setData({ ...data, childAge: age })} style={{ minWidth: 44, height: 44, padding: '0 8px', fontSize: 14, fontWeight: 700, background: data.childAge === age ? COLORS.primary : '#F5F5F5', color: data.childAge === age ? 'white' : '#666', border: 'none', borderRadius: 12, cursor: 'pointer', whiteSpace: 'nowrap' }}>{age}세</button>
          ))}
        </div>
      </div>
      
      <div style={{ marginBottom: 24, textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#888', margin: '0 0 6px' }}>캐릭터</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          {avatars.map(av => (
            <button key={av} onClick={() => setData({ ...data, avatar: av })} style={{ width: 56, height: 56, fontSize: 32, background: data.avatar === av ? COLORS.warm : '#F9F9F9', border: data.avatar === av ? `3px solid ${COLORS.primary}` : '3px solid transparent', borderRadius: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{av}</button>
          ))}
        </div>
      </div>
      
      <button onClick={() => { setChildData({ name: data.childName, age: data.childAge, avatar: data.avatar }); onComplete(); }} disabled={!data.childName || !data.childAge || !data.avatar} style={{ padding: '14px 45px', fontSize: 17, fontWeight: 700, color: 'white', background: (data.childName && data.childAge && data.avatar) ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})` : '#DDD', border: 'none', borderRadius: 18, cursor: (data.childName && data.childAge && data.avatar) ? 'pointer' : 'not-allowed' }}>완료! 📚</button>
    </div>
  );
};

// 홈 화면 배경 이미지 - 멘트에 따라 연결
const getHomeBackground = (message) => {
  if (message.includes('엄마 목소리')) return '/home-backgrounds/bg1.png';
  if (message.includes('친구랑 함께')) return '/home-backgrounds/bg2.png';
  if (message.includes('나만의 이야기')) return '/home-backgrounds/bg3.png';
  return '/home-backgrounds/bg1.png';
};

// 책 추천 목록 (책 이미지는 /books/ 폴더에 저장)
const RECOMMENDED_BOOKS = [
  { id: 'book1', name: '책먹는 여우', image: '/books/book1.png' },
  { id: 'book2', name: '엄마가 유령이 되었어!', image: '/books/book2.png' },
  { id: 'book3', name: '나는 두부야!', image: '/books/book3.png' },
  { id: 'book4', name: '나는 너를 사랑해', image: '/books/book4.png' },
];

// HOME
const HomeScreen = ({ onNavigate, childName, avatar, coins, stamps, equippedItems = {} }) => {
  const [dailyMessage] = useState(() => {
    const messages = [
      '오늘은 엄마 목소리로 읽어볼까?',
      '오늘은 친구랑 함께 읽어볼까?',
      '오늘은 나만의 이야기를 만들어볼까?'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  });
  
  const [homeBg] = useState(() => getHomeBackground(dailyMessage));
  const [bookImageErrors, setBookImageErrors] = useState({});
  
  const avatarConfig = AVATAR_CONFIG[avatar] || {};
  const avatarImage = avatarConfig.image;
  const defaultPositions = avatarConfig.positions || {};
  
  // CSS 위치를 { x, y } 형식으로 변환하는 함수
  const convertCssToXY = (cssPos, itemWidth = 0, itemHeight = 0) => {
    if (!cssPos) return null;
    
    let x = 0, y = 0;
    
    // top 값
    if (cssPos.top !== undefined) {
      y = typeof cssPos.top === 'number' ? cssPos.top : parseInt(cssPos.top) || 0;
    }
    
    // left 값
    if (cssPos.left !== undefined) {
      if (cssPos.left === '50%') {
        // 컨테이너가 360px이므로 180px, transform으로 아이템 중심 정렬
        x = 180 - (itemWidth / 2);
      } else if (typeof cssPos.left === 'number') {
        x = cssPos.left;
      } else {
        x = parseInt(cssPos.left) || 0;
      }
    }
    
    // right 값 (hand의 경우)
    if (cssPos.right !== undefined && cssPos.left === undefined) {
      if (typeof cssPos.right === 'number') {
        x = 360 - cssPos.right - itemWidth;
      } else {
        x = 360 - (parseInt(cssPos.right) || 0) - itemWidth;
      }
    }
    
    return { x, y };
  };
  
  // 아이템 크기 정의 (옷장과 동일)
  const itemSizes = {
    head: { width: 80, height: 80 },
    eyes: { width: 100, height: 50 },
    neck: { width: 70, height: 70 },
    hand: { width: 60, height: 80 },
    clothes: { width: 200, height: 200 },
  };
  
  // equippedItems에서 저장된 위치 정보 가져오기 (옷장과 동일한 좌표계 사용)
  const getItemPosition = (slot) => {
    if (equippedItems[slot]?.position) {
      // DraggableItem 형식: { x, y } - 그대로 사용 (옷장과 동일한 좌표계)
      return { 
        left: equippedItems[slot].position.x, 
        top: equippedItems[slot].position.y 
      };
    }
    
    // 기본 위치를 { x, y } 형식으로 변환
    const cssPos = defaultPositions[slot];
    if (cssPos) {
      const size = itemSizes[slot] || { width: 0, height: 0 };
      const xy = convertCssToXY(cssPos, size.width, size.height);
      if (xy) {
        return { left: xy.x, top: xy.y };
      }
    }
    
    // 기본값 (옷장과 동일)
    const fallbackPositions = {
      head: { left: 140, top: 0 },
      eyes: { left: 130, top: 80 },
      neck: { left: 145, top: 140 },
      hand: { left: 280, top: 180 },
      clothes: { left: 80, top: 160 },
    };
    return fallbackPositions[slot] || {};
  };

  // 컬러 팔레트 적용 (채도 낮춤)
  const mainMenus = [
    { id: 'soundbook', emoji: '🎙️', title: '엄마 목소리로 읽기', color: '#5D4037', bg: '#F5E6A3' }, // 노란색 채도 낮춤
    { id: 'interactive', emoji: '🤖', title: '친구랑 함께 읽기', color: '#5D4037', bg: '#A8C5E0' }, // 파란색 채도 낮춤
    { id: 'studio', emoji: '✏️', title: '나만의 이야기 만들기', color: '#5D4037', bg: '#B4D4B7' }, // 초록색 채도 낮춤
  ];

  const handleBookClick = (bookId) => {
    onNavigate('book-selection', { bookId });
  };

  // 기존 읽던 책 데이터 (나중에 실제 데이터로 교체)
  const recentBook = {
    title: '구름빵',
    progress: 75,
    thumbnail: '📖',
  };

  return (
    <div style={{ width: '100%', height: '100%', padding: '16px 24px', boxSizing: 'border-box', position: 'relative', overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
      {/* 배경 이미지 */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden' }}>
        <img 
          src={homeBg} 
          alt="배경" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 0.7 }}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.style.background = 'linear-gradient(180deg, #B3E5FC, #E1F5FE)';
          }}
        />
        {/* 하단 워터마크 제거를 위한 오버레이 */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '20%', background: 'linear-gradient(to top, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.7), transparent)' }}></div>
      </div>
      
      {/* 상단: 헤더 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, marginTop: 8, position: 'relative', zIndex: 10 }}>
        <div>
          <h1 style={{ fontSize: 24, color: 'white', margin: '0 0 4px', fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>안녕, {childName}! 👋</h1>
          <p style={{ fontSize: 12, color: 'white', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>오늘도 즐거운 독서 시간이야!</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: 'white', padding: '8px 12px', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <span>⭐</span>
            <span style={{ fontWeight: 700, color: '#F39C12', fontSize: 14 }}>{stamps}</span>
        </div>
          <button onClick={() => onNavigate('character')} style={{ background: 'white', padding: '8px 14px', borderRadius: 16, border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 18 }}>👕</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#E91E63' }}>옷장</span>
          </button>
          <button onClick={() => onNavigate('report')} style={{ background: 'white', padding: '8px 14px', borderRadius: 16, border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 18 }}>📊</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#F39C12' }}>아이 성장 로그</span>
          </button>
      </div>
      </div>

      {/* 메인 콘텐츠 영역 - 좌우 분할 */}
      <div style={{ display: 'flex', gap: 16, flex: '1 1 auto', minHeight: 0, position: 'relative', zIndex: 10, marginBottom: 12 }}>
        {/* 왼쪽: 캐릭터 영역 */}
        <div style={{ flex: '0 0 45%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {/* 말풍선 (캐릭터 바로 위) */}
          <div style={{ position: 'relative', marginBottom: 12 }}>
            <div style={{ background: 'white', padding: '14px 20px', borderRadius: 24, boxShadow: '0 4px 16px rgba(0,0,0,0.2)', position: 'relative' }}>
              <p style={{ fontSize: 16, color: COLORS.text, margin: 0, fontWeight: 600, lineHeight: 1.4, textAlign: 'center' }}>{dailyMessage}</p>
              {/* 말풍선 꼬리 (아래쪽) */}
              <div style={{ position: 'absolute', bottom: -12, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: '12px solid white' }}></div>
            </div>
          </div>
          
          {/* 캐릭터 */}
          <div style={{ position: 'relative', width: 360, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* 옷 */}
            {equippedItems.clothes && (
              <img 
                src={`/clothes/${equippedItems.clothes.id}.png`} 
                alt={equippedItems.clothes.name}
                style={{ 
                  position: 'absolute', 
                  left: getItemPosition('clothes').left, 
                  top: getItemPosition('clothes').top,
                  width: 200, height: 200, objectFit: 'contain', zIndex: 5 
                }}
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
            {/* 캐릭터 */}
            {avatarImage ? (
              <img src={avatarImage} alt="캐릭터" style={{ width: 360, height: 360, objectFit: 'contain', position: 'relative', zIndex: 1 }} />
            ) : (
              <div style={{ fontSize: 270 }}>{avatar}</div>
            )}
            {/* 악세사리들 */}
            {equippedItems.head && (
              <img 
                src={`/accessories/head/${equippedItems.head.id}.png`} 
                alt={equippedItems.head.name}
                style={{ 
                  position: 'absolute', 
                  left: getItemPosition('head').left, 
                  top: getItemPosition('head').top,
                  width: 80, height: 80, objectFit: 'contain', zIndex: 10 
                }}
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
            {equippedItems.eyes && (
              <img 
                src={`/accessories/eyes/${equippedItems.eyes.id}.png`} 
                alt={equippedItems.eyes.name}
                style={{ 
                  position: 'absolute', 
                  left: getItemPosition('eyes').left, 
                  top: getItemPosition('eyes').top,
                  width: 100, height: 50, objectFit: 'contain', zIndex: 10 
                }}
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
            {equippedItems.neck && (
              <img 
                src={`/accessories/neck/${equippedItems.neck.id}.png`} 
                alt={equippedItems.neck.name}
                style={{ 
                  position: 'absolute', 
                  left: getItemPosition('neck').left, 
                  top: getItemPosition('neck').top,
                  width: 70, height: 70, objectFit: 'contain', zIndex: 10 
                }}
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
            {equippedItems.hand && (
              <img 
                src={`/accessories/hand/${equippedItems.hand.id}.png`} 
                alt={equippedItems.hand.name}
                style={{ 
                  position: 'absolute', 
                  left: getItemPosition('hand').left, 
                  top: getItemPosition('hand').top,
                  width: 60, height: 80, objectFit: 'contain', zIndex: 10 
                }}
                onError={(e) => e.target.style.display = 'none'}
              />
            )}
          </div>
        </div>

        {/* 오른쪽: 책 추천 영역 */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'flex-start', paddingTop: 50, paddingBottom: 20, paddingLeft: 20, paddingRight: 20 }}>
          {/* 어제 읽던 책 */}
          <div style={{ background: 'rgba(255, 255, 255, 0.9)', borderRadius: 15.4, padding: '13px 18px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: '2px solid #E91E63', transform: 'scale(1.1)', transformOrigin: 'center' }}>
            <p style={{ fontSize: 13, color: '#999', margin: '0 0 9px' }}>어제 읽던 책, 이어 읽을까?</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
              <img 
                src="/book_1.png" 
                alt={recentBook.title}
                style={{ width: 60, height: 75, objectFit: 'cover', borderRadius: 8, flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `<div style="width: 60px; height: 75px; background: #E0E0E0; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0;">${recentBook.thumbnail}</div>`;
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 18, color: COLORS.text, margin: '0 0 7px', fontWeight: 700 }}>{recentBook.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <div style={{ flex: 1, height: 7, background: '#E0E0E0', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${recentBook.progress}%`, height: '100%', background: 'linear-gradient(90deg, #64B5F6, #1976D2)', borderRadius: 3 }}></div>
                  </div>
                  <span style={{ fontSize: 12, color: '#666', fontWeight: 600 }}>{recentBook.progress}%</span>
                </div>
              </div>
              <button style={{ background: 'linear-gradient(135deg, #64B5F6, #1976D2)', color: 'white', border: 'none', borderRadius: 11, padding: '9px 18px', cursor: 'pointer', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                ▶ 읽기
              </button>
            </div>
          </div>

          {/* 책 추천 */}
          <div style={{ background: 'rgba(255, 255, 255, 0.9)', borderRadius: 15.4, padding: '15px 16px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: '2px solid #FF6B6B', transform: 'scale(1.1)', transformOrigin: 'center', minHeight: 150 }}>
            <h3 style={{ fontSize: 18, color: COLORS.text, margin: '0 0 10px', fontWeight: 700 }}>📚 책 추천</h3>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'space-around', alignItems: 'flex-start' }}>
              {RECOMMENDED_BOOKS.map((book) => (
                <div key={book.id} style={{ position: 'relative', cursor: 'pointer', flex: '0 0 auto' }} onClick={() => handleBookClick(book.id)}>
                  {bookImageErrors[book.id] ? (
                    <div style={{ width: 70, height: 90, background: '#E0E0E0', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#999', textAlign: 'center', padding: '4px' }}>
                      {book.name}
                    </div>
                  ) : (
                    <img 
                      src={book.image} 
                      alt={book.name}
                      style={{ width: 70, height: 90, objectFit: 'cover', borderRadius: 9, boxShadow: '0 2px 8px rgba(0,0,0,0.2)', display: 'block' }}
                      onError={() => {
                        setBookImageErrors(prev => ({ ...prev, [book.id]: true }));
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 하단: 메뉴 버튼들 (납작하게) */}
      <div style={{ display: 'flex', gap: 12, position: 'relative', zIndex: 10, flexShrink: 0, marginBottom: 6 }}>
        {mainMenus.map((menu) => (
          <button 
            key={menu.id} 
            onClick={() => onNavigate(menu.id)} 
            style={{ 
              flex: 1,
              background: menu.bg, 
              border: 'none', 
              borderRadius: 18, 
              padding: '8px 12px', 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',
              gap: 4,
              cursor: 'pointer', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              transition: 'transform 0.2s',
              minHeight: 60,
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: 28, color: 'white' }}>{menu.emoji}</div>
            <h3 style={{ fontSize: 12, color: menu.color, margin: 0, fontWeight: 800, textAlign: 'center' }}>{menu.title}</h3>
          </button>
        ))}
      </div>
    </div>
  );
};

// 아바타 이모지 → 이미지 매핑 및 부위별 위치 설정
const AVATAR_CONFIG = {
  '🦁': {
    image: '/characters/lion.png',
    positions: {
      head: { top: 5, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 120, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 75, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 180, right: 20 },
    }
  },
  '🐰': {
    image: '/characters/rabbit.png',
    positions: {
      head: { top: -20, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 130, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 90, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 200, right: 10 },
    }
  },
  '🐻': {
    image: '/characters/bear.png',
    positions: {
      head: { top: 10, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 115, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 70, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 180, right: 15 },
    }
  },
  '🦊': {
    image: '/characters/fox.png',
    positions: {
      head: { top: 5, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 120, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 75, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 185, right: 10 },
    }
  },
  '🐼': {
    image: '/characters/panda.png',
    positions: {
      head: { top: 10, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 125, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 80, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 190, right: 15 },
    }
  },
  '🐨': {
    image: '/characters/koala.png',
    positions: {
      head: { top: 15, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 130, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 85, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 195, right: 10 },
    }
  },
  '🦄': {
    image: '/characters/unicorn.png',
    positions: {
      head: { top: -10, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 125, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 85, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 190, right: 15 },
    }
  },
  '🐯': {
    image: '/characters/tiger.png',
    positions: {
      head: { top: 5, left: '50%', transform: 'translateX(-50%)' },
      neck: { top: 120, left: '50%', transform: 'translateX(-50%)' },
      eyes: { top: 75, left: '50%', transform: 'translateX(-50%)' },
      hand: { top: 185, right: 10 },
    }
  },
};

// 하위 호환용
const AVATAR_IMAGES = Object.fromEntries(
  Object.entries(AVATAR_CONFIG).map(([k, v]) => [k, v.image])
);

// 악세사리 부위별 아이템 정의
// 이미지 경로: /accessories/{부위}/{아이템id}.png
const ACCESSORY_ITEMS = {
  head: [
    { id: 'crown', name: '왕관', price: 150 },
    { id: 'cap', name: '모자', price: 60 },
    { id: 'ribbon_head', name: '리본', price: 50 },
    { id: 'flower', name: '꽃', price: 40 },
    { id: 'tiara', name: '티아라', price: 120 },
  ],
  neck: [
    { id: 'ribbon_neck', name: '리본', price: 50 },
    { id: 'necklace', name: '목걸이', price: 80 },
    { id: 'scarf', name: '스카프', price: 70 },
    { id: 'bowtie', name: '나비넥타이', price: 60 },
  ],
  eyes: [
    { id: 'glasses', name: '안경', price: 45 },
    { id: 'sunglasses', name: '선글라스', price: 70 },
    { id: 'heart_glasses', name: '하트안경', price: 90 },
    { id: 'star_glasses', name: '별안경', price: 85 },
  ],
  hand: [
    { id: 'balloon', name: '풍선', price: 30 },
    { id: 'wand', name: '마법봉', price: 100 },
    { id: 'teddy', name: '곰인형', price: 80 },
    { id: 'flower_bouquet', name: '꽃다발', price: 90 },
    { id: 'lollipop', name: '막대사탕', price: 40 },
  ],
};

// 드래그 가능한 아이템 컴포넌트
const DraggableItem = ({ src, alt, initialPos, size, zIndex, onPositionChange, editMode }) => {
  const [pos, setPos] = useState(initialPos);
  const [dragging, setDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  
  const handleMouseDown = (e) => {
    if (!editMode) return;
    setDragging(true);
    setStartPos({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };
  
  const handleMouseMove = (e) => {
    if (!dragging) return;
    const newPos = { x: e.clientX - startPos.x, y: e.clientY - startPos.y };
    setPos(newPos);
    onPositionChange && onPositionChange(newPos);
  };
  
  const handleMouseUp = () => setDragging(false);
  
  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging, startPos]);

  return (
    <img 
      src={src} 
      alt={alt}
      onMouseDown={handleMouseDown}
      style={{ 
        position: 'absolute', 
        left: pos.x, 
        top: pos.y, 
        width: size.width, 
        height: size.height, 
        objectFit: 'contain', 
        zIndex,
        cursor: editMode ? 'move' : 'default',
        border: editMode ? '2px dashed #E91E63' : 'none',
        borderRadius: 8,
      }}
      onError={(e) => e.target.style.display = 'none'}
    />
  );
};

// 캐릭터 꾸미기
const CharacterCustomize = ({ onBack, avatar, stamps, setStamps, ownedItems, setOwnedItems, equippedItems, setEquippedItems }) => {
  const [tab, setTab] = useState('accessory');
  const [accessoryPart, setAccessoryPart] = useState('head');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [editMode, setEditMode] = useState(false);
  
  const avatarConfig = AVATAR_CONFIG[avatar] || {};
  const positions = avatarConfig.positions || {};
  
  // 기본 위치 설정
  const defaultPositions = {
    head: { x: 140, y: 0 },
    eyes: { x: 130, y: 80 },
    neck: { x: 145, y: 140 },
    hand: { x: 280, y: 180 },
    clothes: { x: 80, y: 160 },
  };
  
  // equippedItems에서 저장된 위치를 불러오거나 기본값 사용
  const [itemPositions, setItemPositions] = useState(() => {
    const saved = {};
    ['head', 'eyes', 'neck', 'hand', 'clothes'].forEach(slot => {
      saved[slot] = equippedItems[slot]?.position || defaultPositions[slot];
    });
    return saved;
  });
  
  // equippedItems가 변경될 때 위치 정보 동기화
  useEffect(() => {
    const updated = { ...itemPositions };
    ['head', 'eyes', 'neck', 'hand', 'clothes'].forEach(slot => {
      if (equippedItems[slot] && equippedItems[slot].position) {
        updated[slot] = equippedItems[slot].position;
      } else if (equippedItems[slot] && !equippedItems[slot].position) {
        updated[slot] = defaultPositions[slot];
      }
    });
    setItemPositions(updated);
  }, [equippedItems.head?.id, equippedItems.eyes?.id, equippedItems.neck?.id, equippedItems.hand?.id, equippedItems.clothes?.id]);
  
  const allItems = {
    clothes: [
      { id: 'tshirt_red', emoji: '👕', name: '빨간 티셔츠', price: 80, color: '#FF6B6B' },
      { id: 'tshirt_blue', emoji: '👕', name: '파란 티셔츠', price: 80, color: '#64B5F6' },
      { id: 'dress_pink', emoji: '👗', name: '핑크 원피스', price: 120, color: '#F48FB1' },
      { id: 'dress_yellow', emoji: '👗', name: '노란 원피스', price: 120, color: '#FFF176' },
      { id: 'hoodie', emoji: '🧥', name: '후드티', price: 100, color: '#90A4AE' },
      { id: 'jacket', emoji: '🧥', name: '재킷', price: 130, color: '#8D6E63' },
      { id: 'overall', emoji: '🩱', name: '멜빵바지', price: 90, color: '#4DB6AC' },
      { id: 'suit', emoji: '🤵', name: '정장', price: 200, color: '#37474F' },
      { id: 'hanbok', emoji: '👘', name: '한복', price: 180, color: '#E91E63' },
      { id: 'cape', emoji: '🦸', name: '망토', price: 150, color: '#7E57C2' },
    ],
    background: [
      { id: 'map_forest', emoji: '🌲', name: '숲속 마을', price: 200, preview: 'linear-gradient(180deg, #81C784, #4CAF50)' },
      { id: 'map_ocean', emoji: '🌊', name: '바다 왕국', price: 200, preview: 'linear-gradient(180deg, #64B5F6, #1976D2)' },
      { id: 'map_candy', emoji: '🍭', name: '캔디 나라', price: 250, preview: 'linear-gradient(180deg, #F48FB1, #E91E63)' },
      { id: 'map_space', emoji: '🚀', name: '우주 정거장', price: 300, preview: 'linear-gradient(180deg, #311B92, #000051)' },
      { id: 'map_castle', emoji: '🏰', name: '요정 성', price: 280, preview: 'linear-gradient(180deg, #CE93D8, #9C27B0)' },
    ],
  };
  
  const bgColors = ['#FFFFFF', '#FFE0B2', '#FFCDD2', '#C8E6C9', '#BBDEFB', '#E1BEE7', '#FFF9C4', '#B2EBF2'];
  
  const isOwned = (id) => true; // 모든 아이템 소유 상태
  const buyItem = (item) => {}; // 구매 비활성화
  const equipItem = (item, slot) => { 
    if (equippedItems[slot]?.id === item.id) {
      // 이미 착용 중이면 해제
      setEquippedItems(prev => ({ ...prev, [slot]: null }));
    } else {
      // 새로 착용할 때 기본 위치 설정
      const defaultPos = defaultPositions[slot] || { x: 140, y: 0 };
      setEquippedItems(prev => ({ 
        ...prev, 
        [slot]: { 
          ...item, 
          slot,
          position: prev[slot]?.position || defaultPos
        } 
      }));
    }
  };

  const avatarImage = AVATAR_IMAGES[avatar];
  const equippedBg = equippedItems.background;
  const displayBg = equippedBg?.preview || bgColor;

  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(180deg, #FCE4EC, #F8BBD9)', padding: 24, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <button onClick={onBack} style={{ width: 46, height: 46, borderRadius: 14, background: 'white', border: 'none', fontSize: 22, cursor: 'pointer' }}>←</button>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: '#E91E63', flex: 1 }}>🎀 캐릭터 꾸미기</h2>
        <button onClick={() => setEditMode(!editMode)} style={{ padding: '8px 16px', borderRadius: 20, background: editMode ? '#E91E63' : 'white', color: editMode ? 'white' : '#E91E63', border: '2px solid #E91E63', fontWeight: 700, cursor: 'pointer', marginRight: 8 }}>
          {editMode ? '✓ 편집완료' : '🔧 위치편집'}
        </button>
        <div style={{ background: 'white', padding: '8px 16px', borderRadius: 20 }}>⭐ <span style={{ fontWeight: 700, color: '#F39C12' }}>{stamps}</span></div>
      </div>
      <div style={{ display: 'flex', gap: 20, height: 'calc(100% - 70px)' }}>
        <div style={{ flex: 1, background: displayBg, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          {editMode && (
            <div style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(233,30,99,0.9)', color: 'white', padding: '6px 12px', borderRadius: 8, fontSize: 11, fontWeight: 600, zIndex: 100 }}>
              🔧 드래그하여 위치 조정
          </div>
          )}
          <div style={{ position: 'relative', width: 360, height: 360 }}>
            {/* 머리 악세사리 */}
            {equippedItems.head && (
              <DraggableItem
                src={`/accessories/head/${equippedItems.head.id}.png`}
                alt={equippedItems.head.name}
                initialPos={itemPositions.head}
                size={{ width: 80, height: 80 }}
                zIndex={10}
                editMode={editMode}
                onPositionChange={(pos) => {
                  setItemPositions(p => ({ ...p, head: pos }));
                  setEquippedItems(prev => ({ ...prev, head: { ...prev.head, position: pos } }));
                }}
              />
            )}
            {/* 눈 악세사리 */}
            {equippedItems.eyes && (
              <DraggableItem
                src={`/accessories/eyes/${equippedItems.eyes.id}.png`}
                alt={equippedItems.eyes.name}
                initialPos={itemPositions.eyes}
                size={{ width: 100, height: 50 }}
                zIndex={10}
                editMode={editMode}
                onPositionChange={(pos) => {
                  setItemPositions(p => ({ ...p, eyes: pos }));
                  setEquippedItems(prev => ({ ...prev, eyes: { ...prev.eyes, position: pos } }));
                }}
              />
            )}
            {/* 목 악세사리 */}
            {equippedItems.neck && (
              <DraggableItem
                src={`/accessories/neck/${equippedItems.neck.id}.png`}
                alt={equippedItems.neck.name}
                initialPos={itemPositions.neck}
                size={{ width: 70, height: 70 }}
                zIndex={10}
                editMode={editMode}
                onPositionChange={(pos) => {
                  setItemPositions(p => ({ ...p, neck: pos }));
                  setEquippedItems(prev => ({ ...prev, neck: { ...prev.neck, position: pos } }));
                }}
              />
            )}
            {/* 손 악세사리 */}
            {equippedItems.hand && (
              <DraggableItem
                src={`/accessories/hand/${equippedItems.hand.id}.png`}
                alt={equippedItems.hand.name}
                initialPos={itemPositions.hand}
                size={{ width: 60, height: 80 }}
                zIndex={10}
                editMode={editMode}
                onPositionChange={(pos) => {
                  setItemPositions(p => ({ ...p, hand: pos }));
                  setEquippedItems(prev => ({ ...prev, hand: { ...prev.hand, position: pos } }));
                }}
              />
            )}
            {/* 옷 렌더링 */}
            {equippedItems.clothes && (
              <DraggableItem
                src={`/clothes/${equippedItems.clothes.id}.png`}
                alt={equippedItems.clothes.name}
                initialPos={itemPositions.clothes}
                size={{ width: 200, height: 200 }}
                zIndex={5}
                editMode={editMode}
                onPositionChange={(pos) => {
                  setItemPositions(p => ({ ...p, clothes: pos }));
                  setEquippedItems(prev => ({ ...prev, clothes: { ...prev.clothes, position: pos } }));
                }}
              />
            )}
            {/* 캐릭터 */}
            {avatarConfig.image ? (
              <img src={avatarConfig.image} alt="캐릭터" style={{ width: 360, height: 360, objectFit: 'contain', position: 'relative', zIndex: 1 }} />
            ) : (
              <div style={{ fontSize: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>{avatar}</div>
            )}
        </div>
          </div>
        <div style={{ width: 320, background: 'white', borderRadius: 24, padding: 16, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {['accessory', 'clothes', 'background'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '10px 0', fontSize: 12, fontWeight: 600, background: tab === t ? '#FCE4EC' : '#F5F5F5', border: tab === t ? '2px solid #E91E63' : '2px solid transparent', borderRadius: 10, cursor: 'pointer' }}>
                {t === 'accessory' ? '✨악세사리' : t === 'clothes' ? '👕옷' : '🗺️배경'}
              </button>
            ))}
          </div>
          
          {/* 악세사리 부위 선택 */}
          {tab === 'accessory' && (
            <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
              {[
                { id: 'head', label: '👒머리' },
                { id: 'neck', label: '🎀목' },
                { id: 'eyes', label: '👓눈' },
                { id: 'hand', label: '🎈손' },
              ].map(part => (
                <button key={part.id} onClick={() => setAccessoryPart(part.id)} style={{ flex: 1, padding: '8px 0', fontSize: 11, fontWeight: 600, background: accessoryPart === part.id ? '#E8F5E9' : '#F5F5F5', border: accessoryPart === part.id ? '2px solid #4CAF50' : '2px solid transparent', borderRadius: 8, cursor: 'pointer' }}>
                  {part.label}
                </button>
              ))}
            </div>
          )}
          
          {/* 배경 탭 - 색상 선택 */}
          {tab === 'background' && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#888', marginBottom: 8 }}>🎨 배경 색상</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {bgColors.map(c => (
                  <button key={c} onClick={() => { setBgColor(c); setEquippedItems(prev => ({ ...prev, background: null })); }} style={{ width: 32, height: 32, borderRadius: 8, background: c, border: bgColor === c && !equippedBg ? '3px solid #E91E63' : '2px solid #DDD', cursor: 'pointer' }} />
                ))}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#888', marginTop: 12, marginBottom: 8 }}>🗺️ 맵 구매</div>
            </div>
          )}
          
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, overflowY: 'auto' }}>
            {tab === 'accessory' ? (
              // 악세사리: 부위별 아이템 표시
              ACCESSORY_ITEMS[accessoryPart].map(item => {
                const equipped = equippedItems[accessoryPart]?.id === item.id;
              return (
                  <button key={item.id} onClick={() => equipItem({ ...item, part: accessoryPart }, accessoryPart)} style={{ padding: 14, background: equipped ? '#FCE4EC' : '#E8F5E9', border: equipped ? '2px solid #E91E63' : '2px solid #4CAF50', borderRadius: 16, cursor: 'pointer' }}>
                    <div style={{ width: 50, height: 50, margin: '0 auto 6px', background: '#F5F5F5', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#999' }}>
                      이미지
                    </div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 10, color: equipped ? '#E91E63' : '#4CAF50', fontWeight: 600 }}>{equipped ? '착용중' : '보유'}</div>
                </button>
              );
              })
            ) : (
              // 옷, 배경
              allItems[tab].map(item => {
                const equipped = tab === 'clothes' 
                  ? equippedItems.clothes?.id === item.id 
                  : equippedItems.background?.id === item.id;
                return (
                  <button key={item.id} onClick={() => equipItem(item, tab)} style={{ padding: 14, background: equipped ? '#FCE4EC' : '#E8F5E9', border: equipped ? '2px solid #E91E63' : '2px solid #4CAF50', borderRadius: 16, cursor: 'pointer' }}>
                    {tab === 'background' && item.preview ? (
                      <div style={{ width: 50, height: 50, borderRadius: 10, background: item.preview, margin: '0 auto 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{item.emoji}</div>
                    ) : tab === 'clothes' ? (
                      <img src={`/clothes/${item.id}.png`} alt={item.name} style={{ width: 50, height: 50, objectFit: 'contain', marginBottom: 6 }} onError={(e) => { e.target.style.display = 'none'; }} />
                    ) : (
                      <div style={{ fontSize: 32, marginBottom: 6, color: item.color || 'inherit' }}>{item.emoji}</div>
                    )}
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 10, color: equipped ? '#E91E63' : '#4CAF50', fontWeight: 600 }}>{equipped ? '착용중' : '보유'}</div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 작가 스튜디오
const StudioFlow = ({ onBack, onComplete, childName }) => {
  const [step, setStep] = useState('mode');
  const [inputMode, setInputMode] = useState(null);
  const [drawingData, setDrawingData] = useState(null);
  const [character, setCharacter] = useState(null);
  const [background, setBackground] = useState(null);
  const [emotion, setEmotion] = useState(null);
  const [action, setAction] = useState(null);
  const [charOptions] = useState(() => getRandomItems(ALL_CHARACTERS, 8));
  const [bgOptions] = useState(() => getRandomItems(ALL_BACKGROUNDS, 6));
  const [emotionOptions] = useState(() => getRandomItems(ALL_EMOTIONS, 6));
  const [actionOptions] = useState(() => getRandomItems(ALL_ACTIONS, 6));
  const [generatedStory, setGeneratedStory] = useState(null);
  const [progress, setProgress] = useState(0);

  const startGeneration = async (voiceText = null, fromDrawing = false) => {
    setStep('generating');
    setProgress(10); // 시작

    try {
      // 1. 어떤 내용을 그릴지 텍스트 정리
      let storyText = '';
      let promptForAI = '';

      if (inputMode === 'voice' && voiceText) {
        storyText = voiceText;
        promptForAI = voiceText; // 실제론 영어로 번역하면 더 좋습니다
      } else if (inputMode === 'drawing' || fromDrawing) {
        const analysis = analyzeDrawingAndGenerateStory(childName);
        storyText = analysis.text;
        promptForAI = `A cute drawing of ${analysis.detected}, fantasy style, children's book illustration`;
      } else if (character && background && emotion && action) {
        storyText = generateAIStory(character, background, emotion, action);
        // 선택한 요소를 영어 프롬프트로 조합
        promptForAI = `Children's book illustration, ${character.type} character, ${emotion.type} face, ${action.type} action, inside ${background.place}, cute vector art style, warm colors`;
      }

      setProgress(40); // 스토리 준비 완료

      // 2. 우리가 만든 서버(3001번 포트)에게 이미지 만들어달라고 요청!
      const response = await fetch('http://localhost:3001/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: promptForAI
        }),
      });

      if (!response.ok) {
        throw new Error('서버 연결 실패');
      }

      setProgress(80); // 이미지 생성 중...

      const data = await response.json();
      const imageUrl = data.imageUrl; // 서버가 준 이미지 주소

      setProgress(100); // 완료!

      // 3. 결과 화면에 보여주기
      setGeneratedStory({
        text: storyText,
        imageUrl: imageUrl,
        character,
        background,
        emotion,
        action,
        inputMode,
        drawingData
      });

      setStep('result');

    } catch (error) {
      console.error("에러 발생:", error);
      alert("이미지를 만들지 못했어요. 서버가 켜져있는지 확인해주세요!");
      setStep('mode'); // 에러나면 다시 선택 화면으로
    }
  };

  // 그림 모드
  const DrawingMode = () => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [tool, setTool] = useState('pen');
    const [color, setColor] = useState('#333');
    const [brushSize, setBrushSize] = useState(8);
    const colors = ['#333333', '#FFFFFF', '#FF6B6B', '#FF8E8E', '#FFB74D', '#FFCC80', '#FFEB3B', '#FFF176', '#4CAF50', '#81C784', '#2196F3', '#64B5F6', '#9C27B0', '#BA68C8', '#E91E63', '#F06292', '#795548', '#A1887F'];
    
    useEffect(() => { const ctx = canvasRef.current?.getContext('2d'); if (ctx) { ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, 480, 300); } }, []);
    const startDraw = (e) => { setIsDrawing(true); const ctx = canvasRef.current.getContext('2d'); const rect = canvasRef.current.getBoundingClientRect(); ctx.beginPath(); ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top); };
    const draw = (e) => { if (!isDrawing) return; const ctx = canvasRef.current.getContext('2d'); const rect = canvasRef.current.getBoundingClientRect(); ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top); ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color; ctx.lineWidth = tool === 'eraser' ? brushSize * 2 : brushSize; ctx.lineCap = 'round'; ctx.stroke(); };
    const clearAll = () => { const ctx = canvasRef.current.getContext('2d'); ctx.fillStyle = '#FFF'; ctx.fillRect(0, 0, 480, 300); };
    
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 8 }}>
        <h3 style={{ margin: 0, fontSize: 20, color: COLORS.text, fontWeight: 700 }}>🎨 그림을 그려봐!</h3>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center' }}>
          <canvas ref={canvasRef} width={480} height={300} onMouseDown={startDraw} onMouseMove={draw} onMouseUp={() => setIsDrawing(false)} onMouseLeave={() => setIsDrawing(false)} style={{ background: 'white', borderRadius: 14, cursor: tool === 'eraser' ? 'cell' : 'crosshair', boxShadow: '0 4px 18px rgba(0,0,0,0.1)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, background: 'white', padding: 12, borderRadius: 14, width: 180, boxSizing: 'border-box', minHeight: 300 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              <button onClick={() => setTool('pen')} style={{ flex: 1, minWidth: 0, padding: '7px 8px', background: tool === 'pen' ? COLORS.secondary : '#F5F5F5', color: tool === 'pen' ? 'white' : '#666', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 11, textAlign: 'center', whiteSpace: 'nowrap' }}>✏️ 펜</button>
              <button onClick={() => setTool('eraser')} style={{ flex: 1, minWidth: 0, padding: '7px 8px', background: tool === 'eraser' ? '#E91E63' : '#F5F5F5', color: tool === 'eraser' ? 'white' : '#666', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 11, textAlign: 'center', whiteSpace: 'nowrap' }}>🧽 지우개</button>
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#888' }}>🎨 색깔</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 2, width: '100%', boxSizing: 'border-box', overflow: 'hidden', padding: 0 }}>
              {colors.map(c => <button key={c} onClick={() => { setColor(c); setTool('pen'); }} style={{ width: '100%', aspectRatio: '1', borderRadius: 4, background: c, border: color === c && tool === 'pen' ? '2px solid #333' : '1px solid #DDD', cursor: 'pointer', boxSizing: 'border-box', padding: 0, margin: 0, minWidth: 0, maxWidth: '100%' }} />)}
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, color: '#888' }}>✏️ 굵기: {brushSize}</div>
            <input type="range" min="2" max="20" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} style={{ width: '100%' }} />
            <button onClick={clearAll} style={{ padding: 7, background: '#FFE0E0', color: '#E91E63', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 11 }}>🗑️ 전체 지우기</button>
          </div>
        </div>
        <button onClick={() => { setDrawingData(canvasRef.current.toDataURL()); startGeneration(null, true); }} style={{ padding: '12px 40px', background: `linear-gradient(135deg, ${COLORS.secondary}, #81C784)`, color: 'white', border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>✨ 이야기 만들기!</button>
      </div>
    );
  };

  // 스티커 모드
  const StickerMode = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 14 }}>
      <div style={{ display: 'flex', gap: 5 }}>
        {['캐릭터', '배경', '감정', '행동'].map((label, i) => {
          const sel = [character, background, emotion, action][i];
          return (<div key={label} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: sel ? COLORS.secondary : '#E0E0E0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{sel ? '✓' : i + 1}</div>
            <span style={{ fontSize: 10, color: sel ? COLORS.secondary : '#888', fontWeight: 600 }}>{label}</span>
            {i < 3 && <span style={{ color: '#DDD', margin: '0 2px' }}>→</span>}
          </div>);
        })}
      </div>
      {(character || background || emotion || action) && (
        <div style={{ display: 'flex', gap: 8, background: 'white', padding: '6px 16px', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          {character && <span style={{ fontSize: 26 }}>{character.emoji}</span>}
          {background && <><span style={{ color: '#DDD' }}>+</span><span style={{ fontSize: 26 }}>{background.emoji}</span></>}
          {emotion && <><span style={{ color: '#DDD' }}>+</span><span style={{ fontSize: 26 }}>{emotion.emoji}</span></>}
          {action && <><span style={{ color: '#DDD' }}>+</span><span style={{ fontSize: 26 }}>{action.emoji}</span></>}
        </div>
      )}
      {!character && (<>
        <h3 style={{ margin: 0, fontSize: 22, color: COLORS.text, fontWeight: 800 }}>누가 주인공이야? 🌟</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {charOptions.map(c => <button key={c.type} onClick={() => setCharacter(c)} style={{ width: 95, height: 100, background: 'white', border: '3px solid transparent', borderRadius: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.08)' }}><span style={{ fontSize: 38 }}>{c.emoji}</span><span style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, marginTop: 3 }}>{c.name}</span></button>)}
        </div>
      </>)}
      {character && !background && (<>
        <h3 style={{ margin: 0, fontSize: 22, color: COLORS.text, fontWeight: 800 }}>어디서 놀까? 🗺️</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {bgOptions.map(bg => <button key={bg.place} onClick={() => setBackground(bg)} style={{ width: 130, height: 95, background: 'white', border: '3px solid transparent', borderRadius: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.08)' }}><span style={{ fontSize: 35 }}>{bg.emoji}</span><span style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, marginTop: 3 }}>{bg.name}</span></button>)}
        </div>
      </>)}
      {character && background && !emotion && (<>
        <h3 style={{ margin: 0, fontSize: 22, color: COLORS.text, fontWeight: 800 }}>어떤 기분이야? 💗</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {emotionOptions.map(e => <button key={e.type} onClick={() => setEmotion(e)} style={{ width: 105, height: 85, background: 'white', border: '3px solid transparent', borderRadius: 14, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.08)' }}><span style={{ fontSize: 32 }}>{e.emoji}</span><span style={{ fontSize: 11, fontWeight: 600, color: COLORS.text, marginTop: 3 }}>{e.name}</span></button>)}
        </div>
      </>)}
      {character && background && emotion && !action && (<>
        <h3 style={{ margin: 0, fontSize: 22, color: COLORS.text, fontWeight: 800 }}>뭘 하고 있어? ✨</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {actionOptions.map(a => <button key={a.type} onClick={() => setAction(a)} style={{ width: 105, height: 85, background: 'white', border: '3px solid transparent', borderRadius: 14, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.08)' }}><span style={{ fontSize: 32 }}>{a.emoji}</span><span style={{ fontSize: 11, fontWeight: 600, color: COLORS.text, marginTop: 3 }}>{a.name}</span></button>)}
        </div>
      </>)}
      {character && background && emotion && action && (<>
        <h3 style={{ margin: 0, fontSize: 20, color: COLORS.text, fontWeight: 800 }}>완성! 이야기를 만들어볼까? 📖</h3>
        <button onClick={() => startGeneration()} style={{ padding: '14px 50px', background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`, color: 'white', border: 'none', borderRadius: 22, fontSize: 18, fontWeight: 700, cursor: 'pointer' }}>✨ 이야기 만들기!</button>
      </>)}
    </div>
  );

  // 음성 모드 (컴팩트)
  const VoiceMode = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState('');
    const recognitionRef = useRef(null);
    
    useEffect(() => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { setError('음성인식 불가'); return; }
      const r = new SR(); r.lang = 'ko-KR'; r.continuous = true; r.interimResults = true;
      r.onstart = () => { setIsListening(true); setError(''); };
      r.onresult = (e) => { let f = ''; for (let i = 0; i < e.results.length; i++) if (e.results[i].isFinal) f += e.results[i][0].transcript; if (f) setTranscript(p => (p + ' ' + f).trim()); };
      r.onerror = (e) => { setError(e.error === 'not-allowed' ? '마이크 권한 필요' : '에러'); setIsListening(false); };
      r.onend = () => setIsListening(false);
      recognitionRef.current = r;
      return () => recognitionRef.current?.stop();
    }, []);
    
    const toggle = () => { if (isListening) recognitionRef.current?.stop(); else { setTranscript(''); recognitionRef.current?.start(); } };
    const suggestions = ['옛날에 토끼가 살았어요', '숲속에서 친구를 만났어요', '함께 모험을 떠났어요'];
    
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 14 }}>
        <h3 style={{ margin: 0, fontSize: 20, color: COLORS.text, fontWeight: 800 }}>🎤 이야기를 들려줘!</h3>
        {error && <div style={{ background: '#FFE0E0', padding: '6px 14px', borderRadius: 8, color: '#D32F2F', fontSize: 12 }}>⚠️ {error}</div>}
        <button onClick={toggle} style={{ width: 90, height: 90, borderRadius: '50%', background: isListening ? 'linear-gradient(135deg, #f44336, #e91e63)' : `linear-gradient(135deg, ${COLORS.secondary}, #81C784)`, border: 'none', cursor: 'pointer', fontSize: 38, boxShadow: isListening ? '0 0 0 12px rgba(244,67,54,0.2)' : '0 6px 20px rgba(102,187,106,0.4)', animation: isListening ? 'pulse 1.5s infinite' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>{isListening ? '⏹️' : '🎤'}</button>
        <p style={{ fontSize: 13, color: isListening ? '#E91E63' : '#888', fontWeight: 600, margin: 0 }}>{isListening ? '🎧 듣고 있어요...' : '👆 버튼을 누르고 말해봐!'}</p>
        <div style={{ width: '100%', maxWidth: 480, minHeight: 60, background: 'white', borderRadius: 14, padding: 14, boxShadow: '0 3px 12px rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: 10, color: '#888', marginBottom: 4, fontWeight: 600 }}>📝 내가 한 이야기:</div>
          <p style={{ margin: 0, fontSize: 14, color: transcript ? COLORS.text : '#BBB', lineHeight: 1.4 }}>{transcript || '아직 이야기가 없어요...'}</p>
        </div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'center' }}>
          {suggestions.map((s, i) => <button key={i} onClick={() => setTranscript(p => (p + ' ' + s).trim())} style={{ padding: '5px 10px', fontSize: 11, background: 'white', border: `2px solid ${COLORS.secondary}`, borderRadius: 14, cursor: 'pointer', fontWeight: 500 }}>{s}</button>)}
        </div>
        {transcript && <button onClick={() => startGeneration(transcript)} style={{ padding: '12px 40px', background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`, color: 'white', border: 'none', borderRadius: 18, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>✨ 이야기 만들기!</button>}
        <style>{`@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }`}</style>
      </div>
    );
  };

  // 결과 화면
  const ResultScreen = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const speak = () => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(generatedStory.text); u.lang = 'ko-KR'; u.rate = 0.85; u.pitch = 1.1; u.onstart = () => setIsPlaying(true); u.onend = () => setIsPlaying(false); window.speechSynthesis.speak(u); } };
    useEffect(() => { setTimeout(speak, 500); return () => window.speechSynthesis.cancel(); }, []);
    
    return (
      <div style={{ width: '100%', height: '100%', background: 'linear-gradient(180deg, #1a1a2e, #16213e)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {inputMode === 'drawing' && drawingData && <img src={drawingData} alt="내 그림" style={{ position: 'absolute', width: 140, height: 95, borderRadius: 10, top: 10, left: 10, border: '3px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', zIndex: 10 }} />}
          <img src={generatedStory.imageUrl} alt="AI 이미지" onError={(e) => e.target.style.display = 'none'} style={{ maxWidth: '82%', maxHeight: '82%', borderRadius: 18, boxShadow: '0 10px 35px rgba(0,0,0,0.4)' }} />
          {[...Array(12)].map((_, i) => <div key={i} style={{ position: 'absolute', width: 4 + Math.random() * 5, height: 4 + Math.random() * 5, background: ['#FFD700', '#FF69B4', '#87CEEB', '#98FB98'][i % 4], borderRadius: '50%', top: `${15 + Math.random() * 70}%`, left: `${15 + Math.random() * 70}%`, opacity: 0.7, animation: `sparkle ${1.5 + Math.random() * 2}s ease-in-out infinite`, animationDelay: `${Math.random() * 2}s` }} />)}
        </div>
        <div style={{ background: 'white', padding: '20px 28px', borderTopLeftRadius: 26, borderTopRightRadius: 26 }}>
          <p style={{ fontSize: 16, color: COLORS.text, textAlign: 'center', margin: '0 0 16px', lineHeight: 1.7, fontWeight: 500 }}>{generatedStory.text}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            <button onClick={speak} style={{ padding: '10px 24px', background: isPlaying ? '#E0E0E0' : `linear-gradient(135deg, ${COLORS.primary}, #FF8A65)`, color: isPlaying ? '#888' : 'white', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>{isPlaying ? '🔊 재생중...' : '🔊 다시 듣기'}</button>
            <button onClick={() => setStep('loop')} style={{ padding: '10px 24px', background: `linear-gradient(135deg, ${COLORS.secondary}, #81C784)`, color: 'white', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>✅ 완료!</button>
          </div>
        </div>
        <style>{`@keyframes sparkle { 0%, 100% { opacity: 0.2; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.5); } }`}</style>
      </div>
    );
  };

  // 루프 컨트롤
  const LoopControl = () => (
    <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
      <h1 style={{ fontSize: 32, margin: '0 0 6px', fontWeight: 800 }}>잘했어요!</h1>
      <p style={{ fontSize: 16, opacity: 0.9, margin: '0 0 14px' }}>멋진 이야기를 만들었어요!</p>
      <div style={{ background: 'rgba(255,255,255,0.2)', padding: '10px 24px', borderRadius: 20, marginBottom: 30, display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 22 }}>⭐</span><span style={{ fontSize: 15, fontWeight: 700 }}>스탬프 +1, 코인 +20 획득!</span></div>
      <div style={{ display: 'flex', gap: 14 }}>
        <button onClick={() => { setStep('mode'); setCharacter(null); setBackground(null); setEmotion(null); setAction(null); setDrawingData(null); }} style={{ width: 130, height: 110, background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 36, marginBottom: 5 }}>🔁</span><span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>다시 만들기</span></button>
        <button onClick={() => { if (inputMode === 'drawing') setStep('input'); else setStep('result'); }} style={{ width: 130, height: 110, background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 36, marginBottom: 5 }}>🎨</span><span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>수정하기</span></button>
        <button onClick={() => onComplete({ type: 'studio', storyTitle: generatedStory.text.slice(0, 20), duration: 5, completed: true, story: generatedStory })} style={{ width: 130, height: 110, background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 36, marginBottom: 5 }}>🏠</span><span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>끝내기</span></button>
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 'mode': return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <h2 style={{ margin: 0, fontSize: 28, color: COLORS.text, fontWeight: 800 }}>이야기를 어떻게 만들까? 🤔</h2>
          <div style={{ display: 'flex', gap: 18 }}>
            {[{ id: 'drawing', emoji: '🎨', title: '그림으로', desc: '직접 그림 그리기', sub: 'AI가 해석해서 이야기로!' }, { id: 'sticker', emoji: '🧸', title: '스티커로', desc: '캐릭터/배경 선택', sub: 'AI가 동화를 만들어줘요!' }, { id: 'voice', emoji: '🎤', title: '말로', desc: '이야기 말하기', sub: 'AI가 그림을 그려줘요!' }].map(m => (
              <button key={m.id} onClick={() => { setInputMode(m.id); setStep('input'); }} style={{ width: 190, height: 230, background: 'white', border: 'none', borderRadius: 24, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 22px rgba(0,0,0,0.1)' }}>
                <span style={{ fontSize: 60, marginBottom: 10 }}>{m.emoji}</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>{m.title}</span>
                <span style={{ fontSize: 12, color: '#888', marginTop: 4 }}>{m.desc}</span>
                <span style={{ fontSize: 10, color: COLORS.secondary, marginTop: 5, fontWeight: 600 }}>{m.sub}</span>
              </button>
            ))}
          </div>
        </div>
      );
      case 'input': return inputMode === 'drawing' ? <DrawingMode /> : inputMode === 'sticker' ? <StickerMode /> : <VoiceMode />;
      case 'generating': return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          <div style={{ fontSize: 80, marginBottom: 20, animation: 'bounce 1s infinite' }}>{character?.emoji || '✨'}</div>
          <h2 style={{ fontSize: 24, margin: '0 0 16px', fontWeight: 700 }}>{progress < 30 ? '📝 이야기 만드는 중...' : progress < 70 ? '🎨 그림 그리는 중...' : '🔊 목소리 준비 중...'}</h2>
          <div style={{ width: 260, height: 12, background: 'rgba(255,255,255,0.3)', borderRadius: 10, overflow: 'hidden' }}><div style={{ width: `${progress}%`, height: '100%', background: 'white', borderRadius: 10 }} /></div>
          <p style={{ fontSize: 14, opacity: 0.8, marginTop: 12 }}>{progress}%</p>
          <style>{`@keyframes bounce { 0%, 100% { transform: translateY(0) rotate(-5deg); } 50% { transform: translateY(-16px) rotate(5deg); } }`}</style>
        </div>
      );
      case 'result': return <ResultScreen />;
      case 'loop': return <LoopControl />;
      default: return null;
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', background: step === 'result' || step === 'generating' ? 'linear-gradient(135deg, #667eea, #764ba2)' : step === 'loop' ? 'transparent' : 'linear-gradient(180deg, #E5F9ED, #C8E6C9)', display: 'flex', flexDirection: 'column' }}>
      {step !== 'result' && step !== 'loop' && step !== 'generating' && (
        <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={step === 'mode' ? onBack : () => setStep('mode')} style={{ width: 40, height: 40, borderRadius: 12, background: 'white', border: 'none', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          <div><h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: COLORS.secondary }}>✏️ 작가 스튜디오</h2><p style={{ margin: '2px 0 0', fontSize: 10, color: '#888' }}>{childName}의 이야기 만들기</p></div>
        </div>
      )}
      {renderStep()}
    </div>
  );
};

// 엄마 목소리로 읽기 - 목소리 등록 화면
const VoiceSetup = ({ onBack, onComplete, childName, voiceType = 'mom' }) => {
  const voiceLabel = voiceType === 'mom' ? '엄마' : '아빠';
  const [currentScriptIdx, setCurrentScriptIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isTraining, setIsTraining] = useState(true); // 임시: 학습 중 화면 미리보기
  
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const audioChunksRef = useRef([]);

  const scripts = [
    {
      title: "따뜻한 시작",
      guide: "다정하고 차분한 목소리로 읽어주세요",
      text: "옛날 아주 먼 옛날, 울창한 초록 숲속에 호기심 많은 아기 다람쥐 '토토'가 살고 있었어요. 따스한 햇살이 나뭇잎 사이로 반짝이며 내려오는 평화로운 오후였답니다."
    },
    {
      title: "즐거운 모험",
      guide: "아이에게 말하듯 밝고 신나게 읽어주세요",
      text: "우와! 저기 좀 봐! 커다란 무지개 미끄럼틀이 생겼어! 친구들아, 우리 빨리 타러 가자, 응? 정말 신날 거야!"
    },
    {
      title: "긴장되는 순간",
      guide: "조금 빠르고, 비밀을 말하듯 속삭여주세요",
      text: "그런데 갑자기, 수풀 뒤에서 '부스럭' 하는 이상한 소리가 들렸어요. 토토는 깜짝 놀라 그 자리에 멈춰 섰답니다."
    },
    {
      title: "포근한 잠자리",
      guide: "느릿느릿하고 하품하듯 부드럽게 읽어주세요",
      text: "어느새 밤이 찾아오고, 숲속 마을에도 어둠이 내려앉았어요. 달님도 보송보송한 구름 이불을 덮고 코~ 잠을 자네요."
    },
    {
      title: "함께하는 이야기",
      guide: "눈앞에 있는 아이와 대화하듯 자연스럽게 읽어주세요",
      text: "저런, 토토가 갈림길에서 길을 잃어버린 것 같아. 우리가 도와줄까? 오른쪽 꽃길로 가는 게 좋을까, 아니면 왼쪽 숲길이 좋을까?"
    }
  ];

  useEffect(() => {
    setProgress(Math.round((recordings.length / scripts.length) * 100));
  }, [recordings, scripts.length]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

        // 서버로 업로드
        const formData = new FormData();
        formData.append('audio', audioBlob, `recording_${currentScriptIdx + 1}.webm`);
        formData.append('scriptIndex', currentScriptIdx + 1);
        formData.append('voiceType', voiceType);

        try {
          const response = await fetch('http://163.152.214.156:3000/api/upload-voice', {
            method: 'POST',
            body: formData
          });
          const result = await response.json();
          
          if (result.success) {
            if (!recordings.includes(currentScriptIdx)) {
              setRecordings([...recordings, currentScriptIdx]);
            }
          }
        } catch (error) {
          console.error('업로드 오류:', error);
          alert('서버에 연결할 수 없습니다.');
        }
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('마이크 접근 오류:', error);
      alert('마이크 접근 권한이 필요합니다.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsRecording(false);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      startRecording();
    } else {
      stopRecording();
    }
  };

  const nextScript = () => {
    if (currentScriptIdx < scripts.length - 1) {
      setCurrentScriptIdx(currentScriptIdx + 1);
    }
  };

  const prevScript = () => {
    if (currentScriptIdx > 0) {
      setCurrentScriptIdx(currentScriptIdx - 1);
    }
  };

  const trainVoice = async () => {
    if (recordings.length < scripts.length) {
      alert('모든 문장을 녹음해주세요!');
      return;
    }

    setIsTraining(true);
    try {
      // 목소리 학습 API 호출
      const response = await fetch('http://163.152.214.156:3000/api/elevenlabs/clone-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childName, voiceType })
      });

      const result = await response.json();
      if (result.success) {
        alert(`${voiceLabel} 목소리 등록이 완료되었습니다!`);
        onComplete();
      } else {
        alert('목소리 학습에 실패했습니다.');
      }
    } catch (error) {
      console.error('학습 오류:', error);
      alert('목소리 학습 중 오류가 발생했습니다.');
    } finally {
      setIsTraining(false);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bg, display: 'flex', flexDirection: 'column' }}>
      {/* 헤더 */}
      <div style={{ padding: '16px 20px', background: 'white', borderBottom: `2px solid ${COLORS.warm}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, background: COLORS.warm, border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: COLORS.text }}>{voiceLabel} 목소리 등록 ({currentScriptIdx + 1}/{scripts.length})</h2>
        </div>
        <div style={{ width: 200, height: 8, background: COLORS.warm, borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: COLORS.primary, borderRadius: 10, transition: 'width 0.3s' }} />
        </div>
      </div>

      <div style={{ flex: 1, padding: 24, overflow: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* 첫 페이지 설명 */}
        {currentScriptIdx === 0 && (
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎙️</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: COLORS.text, margin: '0 0 8px' }}>부모의 목소리로<br />아이의 읽기 경험을 이어주세요</h3>
            <p style={{ fontSize: 14, color: '#888', margin: 0 }}>직접 읽어주지 못할 때도, 아이는 안정감을 느낍니다.</p>
          </div>
        )}

        {/* 스크립트 카드 */}
        <div style={{ background: 'white', borderRadius: 24, padding: 24, maxWidth: 600, width: '100%', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: `2px solid ${COLORS.warm}` }}>
          {/* 타이틀 뱃지 */}
          <div style={{ background: COLORS.primary, color: 'white', padding: '8px 20px', borderRadius: 20, display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16, fontWeight: 700 }}>
            <span>{currentScriptIdx + 1}. {scripts[currentScriptIdx].title}</span>
            {recordings.includes(currentScriptIdx) && <span>✓</span>}
          </div>

          {/* 가이드 */}
          <div style={{ background: COLORS.warm, padding: '12px 16px', borderRadius: 16, marginBottom: 16, textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: 14, color: COLORS.text, fontWeight: 600 }}>{scripts[currentScriptIdx].guide}</p>
          </div>

          {/* 스크립트 텍스트 */}
          <div style={{ background: `linear-gradient(135deg, ${COLORS.warm}, white)`, padding: 20, borderRadius: 16, marginBottom: 24, minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.8, color: COLORS.text, textAlign: 'center' }}>
              "{scripts[currentScriptIdx].text}"
            </p>
          </div>

          {/* 녹음 버튼 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <button
              onClick={toggleRecording}
              style={{
                width: 80, height: 80, borderRadius: '50%',
                background: isRecording ? '#EF5350' : COLORS.primary,
                border: 'none', color: 'white', fontSize: 32,
                cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              {isRecording ? '⏹' : '🎙️'}
            </button>
            <p style={{ margin: 0, fontSize: 14, color: isRecording ? '#EF5350' : '#888', fontWeight: 600 }}>
              {isRecording ? '녹음 중... 완료되면 버튼을 누르세요' : '버튼을 눌러 녹음 시작'}
            </p>
            {recordings.includes(currentScriptIdx) && !isRecording && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: COLORS.secondary, fontWeight: 600 }}>
                <span>✓</span>
                <span>녹음 완료!</span>
              </div>
            )}
          </div>
        </div>

        {/* 네비게이션 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: 600, marginTop: 24 }}>
          <button
            onClick={prevScript}
            disabled={currentScriptIdx === 0}
            style={{
              padding: '12px 24px', background: currentScriptIdx === 0 ? '#EEE' : 'white',
              border: `2px solid ${currentScriptIdx === 0 ? '#DDD' : COLORS.warm}`,
              borderRadius: 16, fontSize: 14, fontWeight: 700,
              color: currentScriptIdx === 0 ? '#999' : COLORS.text,
              cursor: currentScriptIdx === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            ← 이전
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {scripts.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === currentScriptIdx ? 32 : 8,
                  height: 8,
                  background: i === currentScriptIdx ? COLORS.primary : recordings.includes(i) ? COLORS.secondary : '#DDD',
                  borderRadius: 4,
                  transition: 'all 0.3s'
                }}
              />
            ))}
          </div>
          <button
            onClick={nextScript}
            disabled={currentScriptIdx === scripts.length - 1}
            style={{
              padding: '12px 24px', background: currentScriptIdx === scripts.length - 1 ? '#EEE' : 'white',
              border: `2px solid ${currentScriptIdx === scripts.length - 1 ? '#DDD' : COLORS.warm}`,
              borderRadius: 16, fontSize: 14, fontWeight: 700,
              color: currentScriptIdx === scripts.length - 1 ? '#999' : COLORS.text,
              cursor: currentScriptIdx === scripts.length - 1 ? 'not-allowed' : 'pointer'
            }}
          >
            다음 →
          </button>
        </div>
      </div>

      {/* 하단 버튼 */}
      <div style={{ padding: 16, background: 'white', borderTop: `2px solid ${COLORS.warm}`, display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button
          onClick={onBack}
          style={{
            flex: 1, maxWidth: 200, padding: 14, background: '#F5F5F5',
            border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
            color: COLORS.text, cursor: 'pointer'
          }}
        >
          나중에 하기
        </button>
        <button
          onClick={trainVoice}
          disabled={isTraining || recordings.length < scripts.length}
          style={{
            flex: 1.5, maxWidth: 300, padding: 14, background: recordings.length >= scripts.length && !isTraining ? COLORS.primary : '#DDD',
            border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700,
            color: 'white', cursor: recordings.length >= scripts.length && !isTraining ? 'pointer' : 'not-allowed'
          }}
        >
          {isTraining ? '학습 중...' : '학습 시작하기'}
        </button>
      </div>
    </div>
  );
};

// 엄마 목소리로 읽기 - 동화책 읽기 화면
const DocumentReader = ({ onBack, childName }) => {
  const [readerMode, setReaderMode] = useState('select'); // 'select', 'reading', 'custom'
  const [bookData, setBookData] = useState(null);
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [isLoadingBook, setIsLoadingBook] = useState(false);
  const [documentText, setDocumentText] = useState('');
  const [isReading, setIsReading] = useState(false);
  const audioRef = useRef(null);

  const loadBook = async () => {
    setIsLoadingBook(true);
    try {
      const response = await fetch('http://163.152.214.156:3000/api/book');
      const result = await response.json();
      if (result.success && result.book) {
        setBookData(result.book);
        setCurrentPageIdx(0);
        setReaderMode('reading');
      } else {
        alert('동화책을 불러올 수 없습니다.');
      }
    } catch (error) {
      console.error('동화책 로드 오류:', error);
      alert('서버에 연결할 수 없습니다.');
    } finally {
      setIsLoadingBook(false);
    }
  };

  const readText = async (text) => {
    setIsReading(true);
    try {
      const response = await fetch('http://163.152.214.156:3000/api/elevenlabs/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName,
          text
        })
      });

      if (!response.ok) throw new Error('TTS 변환 실패');

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      if (audioRef.current) {
        audioRef.current.pause();
        URL.revokeObjectURL(audioRef.current.src);
      }

      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        setIsReading(false);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        setIsReading(false);
        alert('오디오 재생 중 오류가 발생했습니다.');
      };

      await audio.play();
    } catch (error) {
      console.error('TTS 오류:', error);
      alert('읽기 중 오류가 발생했습니다: ' + error.message);
      setIsReading(false);
    }
  };

  const stopReading = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsReading(false);
  };

  const readCurrentPage = () => {
    if (bookData && bookData.pages[currentPageIdx]) {
      readText(bookData.pages[currentPageIdx].text);
    }
  };

  const readEntireBook = () => {
    if (bookData) {
      const fullText = bookData.pages.map(p => p.text).join(' ');
      readText(fullText);
    }
  };

  const readDocument = () => {
    if (documentText.trim()) {
      readText(documentText);
    } else {
      alert('읽을 텍스트를 입력해주세요.');
    }
  };

  const nextPage = () => {
    if (bookData && currentPageIdx < bookData.pages.length - 1) {
      stopReading();
      setCurrentPageIdx(currentPageIdx + 1);
    }
  };

  const prevPage = () => {
    if (currentPageIdx > 0) {
      stopReading();
      setCurrentPageIdx(currentPageIdx - 1);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bg, display: 'flex', flexDirection: 'column' }}>
      {/* 헤더 */}
      <div style={{ padding: '16px 20px', background: `linear-gradient(135deg, ${COLORS.primary}, #FF8A65)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 28 }}>📖</div>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: 'white' }}>
            {readerMode === 'select' && '읽기 방식 선택'}
            {readerMode === 'reading' && (bookData?.title || '동화책 읽기')}
            {readerMode === 'custom' && '직접 입력하기'}
          </h2>
        </div>
        <button
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)', border: 'none',
            color: 'white', fontSize: 20, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        {/* 선택 모드 */}
        {readerMode === 'select' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 24 }}>
            <p style={{ fontSize: 16, color: '#888', margin: '0 0 24px', textAlign: 'center' }}>어떤 방식으로 읽어드릴까요?</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, maxWidth: 500, width: '100%' }}>
              <button
                onClick={loadBook}
                disabled={isLoadingBook}
                style={{
                  padding: 32, background: 'white', borderRadius: 24,
                  border: `2px solid ${COLORS.warm}`, cursor: isLoadingBook ? 'wait' : 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ fontSize: 64 }}>📖</div>
                <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>
                  {isLoadingBook ? '불러오는 중...' : '동화책 읽기'}
                </span>
                <span style={{ fontSize: 12, color: '#888' }}>book.json 파일을 읽어요</span>
              </button>
              <button
                onClick={() => setReaderMode('custom')}
                style={{
                  padding: 32, background: 'white', borderRadius: 24,
                  border: `2px solid ${COLORS.warm}`, cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ fontSize: 64 }}>✏️</div>
                <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.text }}>직접 입력</span>
                <span style={{ fontSize: 12, color: '#888' }}>원하는 내용을 입력해요</span>
              </button>
            </div>
          </div>
        )}

        {/* 동화책 읽기 모드 */}
        {readerMode === 'reading' && bookData && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* 페이지 표시 */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.primary }}>
                {currentPageIdx + 1} / {bookData.pages.length} 페이지
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {bookData.pages.map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: idx === currentPageIdx ? 24 : 8,
                      height: 8,
                      background: idx === currentPageIdx ? COLORS.primary : '#DDD',
                      borderRadius: 4,
                      transition: 'all 0.3s'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 텍스트 표시 */}
            <div style={{
              flex: 1, background: COLORS.warm, borderRadius: 20, padding: 32,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `2px solid ${COLORS.warm}`, marginBottom: 16, minHeight: 200
            }}>
              <p style={{ fontSize: 20, lineHeight: 1.8, color: COLORS.text, textAlign: 'center', margin: 0 }}>
                "{bookData.pages[currentPageIdx].text}"
              </p>
            </div>

            {/* 재생 상태 */}
            {isReading && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16, color: COLORS.primary }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  <div style={{ width: 4, height: 16, background: COLORS.primary, borderRadius: 2, animation: 'pulse 0.6s infinite' }} />
                  <div style={{ width: 4, height: 20, background: COLORS.primary, borderRadius: 2, animation: 'pulse 0.6s infinite 0.2s' }} />
                  <div style={{ width: 4, height: 16, background: COLORS.primary, borderRadius: 2, animation: 'pulse 0.6s infinite 0.4s' }} />
                </div>
                <span style={{ fontWeight: 700 }}>읽는 중...</span>
              </div>
            )}

            {/* 하단 버튼 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={prevPage}
                  disabled={currentPageIdx === 0}
                  style={{
                    flex: 1, padding: 14, background: currentPageIdx === 0 ? '#EEE' : 'white',
                    border: `2px solid ${currentPageIdx === 0 ? '#DDD' : COLORS.warm}`,
                    borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: currentPageIdx === 0 ? '#999' : COLORS.text,
                    cursor: currentPageIdx === 0 ? 'not-allowed' : 'pointer'
                  }}
                >
                  ← 이전
                </button>
                {isReading ? (
                  <button
                    onClick={stopReading}
                    style={{
                      flex: 2, padding: 14, background: '#EF5350',
                      border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                      color: 'white', cursor: 'pointer'
                    }}
                  >
                    ⏸ 중지
                  </button>
                ) : (
                  <button
                    onClick={readCurrentPage}
                    style={{
                      flex: 2, padding: 14, background: COLORS.primary,
                      border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                      color: 'white', cursor: 'pointer'
                    }}
                  >
                    🔊 이 페이지 읽기
                  </button>
                )}
                <button
                  onClick={nextPage}
                  disabled={currentPageIdx >= bookData.pages.length - 1}
                  style={{
                    flex: 1, padding: 14, background: currentPageIdx >= bookData.pages.length - 1 ? '#EEE' : 'white',
                    border: `2px solid ${currentPageIdx >= bookData.pages.length - 1 ? '#DDD' : COLORS.warm}`,
                    borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: currentPageIdx >= bookData.pages.length - 1 ? '#999' : COLORS.text,
                    cursor: currentPageIdx >= bookData.pages.length - 1 ? 'not-allowed' : 'pointer'
                  }}
                >
                  다음 →
                </button>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  onClick={() => { setReaderMode('select'); setBookData(null); setCurrentPageIdx(0); }}
                  style={{
                    flex: 1, padding: 14, background: '#F5F5F5',
                    border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: COLORS.text, cursor: 'pointer'
                  }}
                >
                  돌아가기
                </button>
                <button
                  onClick={readEntireBook}
                  disabled={isReading}
                  style={{
                    flex: 1, padding: 14, background: isReading ? '#DDD' : '#64B5F6',
                    border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: 'white', cursor: isReading ? 'not-allowed' : 'pointer'
                  }}
                >
                  📚 전체 읽기
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 직접 입력 모드 */}
        {readerMode === 'custom' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <p style={{ fontSize: 14, color: '#888', margin: '0 0 16px' }}>부모님의 목소리로 읽어드릴 텍스트를 입력하세요.</p>
            <textarea
              value={documentText}
              onChange={(e) => setDocumentText(e.target.value)}
              placeholder="여기에 읽을 내용을 입력하세요...&#10;&#10;예시:&#10;오늘 하루도 수고했어, 우리 아이.&#10;엄마가 항상 응원하고 있어.&#10;잘 자, 내 사랑."
              style={{
                flex: 1, padding: 20, fontSize: 16, border: `2px solid ${COLORS.warm}`,
                borderRadius: 16, resize: 'none', outline: 'none',
                fontFamily: 'inherit', marginBottom: 12
              }}
              disabled={isReading}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 12, color: '#888' }}>{documentText.length} 글자</span>
              {documentText.length > 5000 && (
                <span style={{ fontSize: 12, color: '#EF5350', fontWeight: 600 }}>5000자를 초과했습니다</span>
              )}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => { setReaderMode('select'); setDocumentText(''); }}
                style={{
                  flex: 1, padding: 14, background: '#F5F5F5',
                  border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                  color: COLORS.text, cursor: 'pointer'
                }}
              >
                돌아가기
              </button>
              {isReading ? (
                <button
                  onClick={stopReading}
                  style={{
                    flex: 2, padding: 14, background: '#EF5350',
                    border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: 'white', cursor: 'pointer'
                  }}
                >
                  ⏸ 읽기 중지
                </button>
              ) : (
                <button
                  onClick={readDocument}
                  disabled={!documentText.trim() || documentText.length > 5000}
                  style={{
                    flex: 2, padding: 14,
                    background: documentText.trim() && documentText.length <= 5000 ? COLORS.primary : '#DDD',
                    border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 700,
                    color: 'white', cursor: documentText.trim() && documentText.length <= 5000 ? 'pointer' : 'not-allowed'
                  }}
                >
                  🔊 읽어주기
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

// 책 선택 화면
const BookSelectionScreen = ({ onBack, bookId, onNavigate }) => {
  const selectedBook = RECOMMENDED_BOOKS.find(book => book.id === bookId) || RECOMMENDED_BOOKS[0];
  const [bookImageError, setBookImageError] = useState(false);

  const handleOption = (option) => {
    if (option === 'soundbook') {
      onNavigate('soundbook');
    } else if (option === 'interactive') {
      onNavigate('interactive');
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, boxSizing: 'border-box' }}>
      {/* 헤더 */}
      <div style={{ position: 'absolute', top: 24, left: 24 }}>
        <button 
          onClick={onBack} 
          style={{ 
            width: 40, height: 40, borderRadius: 12, 
            background: 'white', border: 'none', fontSize: 20, 
            cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          ←
        </button>
      </div>

      {/* 좌측: 책 커버 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingRight: 20 }}>
        {bookImageError ? (
          <div style={{ width: 280, height: 350, background: '#E0E0E0', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#999' }}>
            {selectedBook.name}
          </div>
        ) : (
          <img 
            src={selectedBook.image} 
            alt={selectedBook.name}
            style={{ width: 280, height: 350, objectFit: 'cover', borderRadius: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
            onError={() => setBookImageError(true)}
          />
        )}
        <h2 style={{ fontSize: 24, fontWeight: 800, color: COLORS.text, margin: '24px 0 0', textAlign: 'center' }}>{selectedBook.name}</h2>
      </div>

      {/* 우측: 선택 옵션 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingLeft: 50 }}>
        <button
          onClick={() => handleOption('soundbook')}
          style={{
            width: '100%', maxWidth: 320, padding: '24px', background: '#F5E6A3',
            border: 'none', borderRadius: 20, cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20
          }}
        >
          <div style={{ fontSize: 56 }}>🎙️</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>엄마 목소리로 읽기</span>
        </button>

        <div style={{ height: 20, flexShrink: 0 }}></div>

        <button
          onClick={() => handleOption('interactive')}
          style={{
            width: '100%', maxWidth: 320, padding: '24px', background: '#A8C5E0',
            border: 'none', borderRadius: 20, cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12
          }}
        >
          <div style={{ fontSize: 56 }}>🤖</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>친구랑 함께 읽기</span>
        </button>
      </div>
    </div>
  );
};

// 엄마 목소리로 읽기 메인 화면
const SoundBookScreen = ({ onBack, childName, initialMode }) => {
  const [mode, setMode] = useState(initialMode || 'main'); // 'main', 'voice-select', 'voice-setup', 'reader'
  const [hasVoice, setHasVoice] = useState(false);
  const [selectedVoiceType, setSelectedVoiceType] = useState(null); // 'mom' or 'dad'

  useEffect(() => {
    // 목소리 등록 여부 확인
    fetch(`http://163.152.214.156:3000/api/get-voice-id/${childName}`)
      .then(res => res.json())
      .then(result => {
        if (result.success && result.voiceId) {
          setHasVoice(true);
        }
      })
      .catch(() => {});
  }, [childName]);

  useEffect(() => {
    if (initialMode === 'voice-setup') {
      setMode('voice-select');
    }
  }, [initialMode]);

  if (mode === 'voice-setup') {
    return <VoiceSetup onBack={() => setMode('voice-select')} onComplete={() => { setMode('main'); setHasVoice(true); }} childName={childName} voiceType={selectedVoiceType} />;
  }

  if (mode === 'reader') {
    return <DocumentReader onBack={() => setMode('main')} childName={childName} />;
  }

  // 엄마/아빠 목소리 선택 화면
  if (mode === 'voice-select') {
    return (
      <div style={{ width: '100%', height: '100%', background: COLORS.bg, display: 'flex', flexDirection: 'column' }}>
        {/* 헤더 */}
        <div style={{ padding: '16px 20px', background: 'white', borderBottom: `2px solid ${COLORS.warm}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, background: COLORS.warm, border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: COLORS.text }}>🎙️ 목소리 등록</h2>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 24 }}>
          <div style={{ background: 'white', borderRadius: 24, padding: 32, maxWidth: 600, width: '100%', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', textAlign: 'center', border: `2px solid ${COLORS.warm}` }}>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, margin: '0 0 8px' }}>누구의 목소리를 등록할까요?</h3>
            <p style={{ fontSize: 14, color: '#888', margin: '0 0 32px' }}>등록할 목소리를 선택해주세요</p>

            {/* 목소리 선택 카드 */}
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginBottom: 32 }}>
              {/* 엄마 목소리 카드 */}
              <div
                onClick={() => setSelectedVoiceType('mom')}
                style={{
                  width: 200, padding: 24, background: selectedVoiceType === 'mom' ? COLORS.warm : '#F9F9F9',
                  borderRadius: 20, cursor: 'pointer', transition: 'all 0.2s',
                  border: selectedVoiceType === 'mom' ? `3px solid ${COLORS.primary}` : '3px solid transparent',
                  position: 'relative'
                }}
              >
                {selectedVoiceType === 'mom' && (
                  <div style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, background: COLORS.primary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14, fontWeight: 700 }}>✓</div>
                )}
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#FFE4E1', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img
                    src="/reading-screen-images/voice-mom.png"
                    alt="엄마"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="font-size: 40px;">👩</span>'; }}
                  />
                </div>
                <h4 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: COLORS.text }}>엄마 목소리</h4>
                <p style={{ margin: 0, fontSize: 12, color: '#888', lineHeight: 1.4 }}>따뜻하고 포근한<br />엄마 목소리로 읽어줄게요</p>
              </div>

              {/* 아빠 목소리 카드 */}
              <div
                onClick={() => setSelectedVoiceType('dad')}
                style={{
                  width: 200, padding: 24, background: selectedVoiceType === 'dad' ? COLORS.warm : '#F9F9F9',
                  borderRadius: 20, cursor: 'pointer', transition: 'all 0.2s',
                  border: selectedVoiceType === 'dad' ? `3px solid ${COLORS.primary}` : '3px solid transparent',
                  position: 'relative'
                }}
              >
                {selectedVoiceType === 'dad' && (
                  <div style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, background: COLORS.primary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14, fontWeight: 700 }}>✓</div>
                )}
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#E3F2FD', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img
                    src="/reading-screen-images/voice-dad.png"
                    alt="아빠"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="font-size: 40px;">👨</span>'; }}
                  />
                </div>
                <h4 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700, color: COLORS.text }}>아빠 목소리</h4>
                <p style={{ margin: 0, fontSize: 12, color: '#888', lineHeight: 1.4 }}>든든하고 편안한<br />아빠 목소리로 읽어줄게요</p>
              </div>
            </div>

            {/* 녹음 시작 버튼 */}
            <button
              onClick={() => selectedVoiceType && setMode('voice-setup')}
              disabled={!selectedVoiceType}
              style={{
                width: '100%', maxWidth: 300, padding: 16,
                background: selectedVoiceType ? COLORS.primary : '#CCC',
                border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700,
                color: 'white', cursor: selectedVoiceType ? 'pointer' : 'not-allowed',
                boxShadow: selectedVoiceType ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              {selectedVoiceType ? '녹음 시작하기 →' : '목소리를 선택해주세요'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bg, display: 'flex', flexDirection: 'column' }}>
      {/* 헤더 */}
      <div style={{ padding: '16px 20px', background: 'white', borderBottom: `2px solid ${COLORS.warm}`, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, background: COLORS.warm, border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: COLORS.text }}>🎙️ 엄마 목소리로 읽기</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 24 }}>
        {!hasVoice && (
          <div style={{ background: 'white', borderRadius: 24, padding: 32, maxWidth: 500, width: '100%', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', textAlign: 'center', border: `2px solid ${COLORS.warm}` }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎙️</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, margin: '0 0 12px' }}>목소리 등록이 필요해요</h3>
            <p style={{ fontSize: 14, color: '#888', margin: '0 0 24px' }}>부모님의 목소리를 등록하면<br />아이에게 동화책을 읽어줄 수 있어요.</p>
            <button
              onClick={() => setMode('voice-select')}
              style={{
                width: '100%', padding: 16, background: COLORS.primary,
                border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700,
                color: 'white', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            >
              목소리 등록하기 →
            </button>
          </div>
        )}

        {hasVoice && (
          <div style={{ background: 'white', borderRadius: 24, padding: 32, maxWidth: 500, width: '100%', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', textAlign: 'center', border: `2px solid ${COLORS.warm}` }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>📖</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, margin: '0 0 12px' }}>동화책을 읽어드릴게요</h3>
            <p style={{ fontSize: 14, color: '#888', margin: '0 0 24px' }}>등록된 목소리로<br />동화책을 읽어드려요.</p>
            <button
              onClick={() => setMode('reader')}
              style={{
                width: '100%', padding: 16, background: COLORS.primary,
                border: 'none', borderRadius: 16, fontSize: 16, fontWeight: 700,
                color: 'white', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            >
              동화책 읽기 시작 →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 부모 리포트
const ParentReport = ({ onBack, logs, childName, onNavigate }) => {
  const [period, setPeriod] = useState('week');
  const studioLogs = logs.filter(l => l.type === 'studio');
  const themes = { 모험: 40, 우정: 25, 동물: 20, 가족: 15 };
  const emotions = { 기쁨: 50, 놀람: 25, 용기: 15, 두려움: 10 };

  const handleVoiceSetup = () => {
    onNavigate('soundbook', { mode: 'voice-setup' });
  };

  return (
    <div style={{ width: '100%', height: '100%', background: '#F5F5F5', padding: '12px 16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, flexShrink: 0 }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 12, background: 'white', border: 'none', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>←</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <span style={{ fontSize: 20 }}>📚</span>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#F39C12' }}>지우의 독서 리포트</h2>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['week', '1주'], ['month', '1달'], ['quarter', '3개월']].map(([id, label]) => (
            <button 
              key={id} 
              onClick={() => setPeriod(id)} 
              style={{ 
                padding: '6px 12px', fontSize: 11, fontWeight: 600, 
                background: period === id ? '#F39C12' : 'white', 
                color: period === id ? 'white' : '#666', 
                border: 'none', borderRadius: 8, cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              {label}
            </button>
          ))}
      </div>
          </div>

      {/* 설정란 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexShrink: 0 }}>
        <button
          onClick={handleVoiceSetup}
          style={{
            flex: 1, padding: '12px 16px', background: 'white', borderRadius: 12,
            border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex', alignItems: 'center', gap: 8
          }}
        >
          <span style={{ fontSize: 20 }}>🎙️</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>목소리 등록</span>
        </button>
        <button
          onClick={() => {}}
          style={{
            flex: 1, padding: '12px 16px', background: 'white', borderRadius: 12,
            border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex', alignItems: 'center', gap: 8
          }}
        >
          <span style={{ fontSize: 20 }}>⚙️</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>계정 설정</span>
        </button>
        </div>

      {/* 리포트 카드들 */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, minHeight: 0, overflow: 'hidden' }}>
        {/* 참여도 / 활동 기록 */}
        <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 16, padding: 16, color: 'white', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>📈</span>
            <span>참여도 / 활동 기록</span>
          </h3>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {[{ label: '만든 이야기', value: `${studioLogs.length}개` }, { label: '총 읽기 시간', value: '45분' }, { label: '읽은 책', value: '8권' }, { label: '대화 횟수', value: '23회' }].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 10, textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
                <div style={{ fontSize: 10, opacity: 0.9 }}>{s.label}</div>
        </div>
            ))}
        </div>
          </div>

        {/* 스토리 테마 선호 */}
        <div style={{ background: 'white', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 700, color: COLORS.text, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>🎭</span>
            <span>스토리 테마 선호</span>
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
            {Object.entries(themes).map(([n, p]) => (
              <div key={n} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                  <span>{n}</span>
                  <span style={{ color: COLORS.primary, fontWeight: 700 }}>{p}%</span>
                </div>
                <div style={{ height: 6, background: '#EEE', borderRadius: 8 }}>
                  <div style={{ width: `${p}%`, height: '100%', background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`, borderRadius: 8 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 감정 표현 패턴 */}
        <div style={{ background: 'white', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 700, color: COLORS.text, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>💗</span>
            <span>감정 표현 패턴</span>
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
            {Object.entries(emotions).map(([n, p]) => (
              <div key={n} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                  <span>{n}</span>
                  <span style={{ color: COLORS.secondary, fontWeight: 700 }}>{p}%</span>
                </div>
                <div style={{ height: 6, background: '#EEE', borderRadius: 8 }}>
                  <div style={{ width: `${p}%`, height: '100%', background: `linear-gradient(90deg, ${COLORS.secondary}, #81C784)`, borderRadius: 8 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI 코칭 제안 */}
        <div style={{ background: COLORS.warm, borderRadius: 16, padding: 12, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: COLORS.primary, display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <span>🤖</span>
            <span>AI 코칭 제안</span>
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'flex-start', minHeight: 0 }}>
            <div style={{ background: 'white', padding: 8, borderRadius: 8, flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>
                💡 <strong>창의성 UP!</strong> {childName}는 모험 테마를 좋아해요!
              </p>
            </div>
            <div style={{ background: 'white', padding: 8, borderRadius: 8, flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>
                📚 <strong>언어 성장</strong> 연결어 사용이 늘고 있어요!
              </p>
            </div>
            <div style={{ background: 'white', padding: 8, borderRadius: 8, flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>
                ⏰ <strong>집중력 향상</strong> 독서 시간이 점점 길어지고 있어요!
              </p>
            </div>
            <div style={{ background: 'white', padding: 8, borderRadius: 8, flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>
                🎯 <strong>독서 습관</strong> 매일 꾸준히 읽는 습관이 형성되고 있어요!
              </p>
            </div>
            <div style={{ background: 'white', padding: 8, borderRadius: 8, flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 11, lineHeight: 1.4 }}>
                🌟 <strong>표현력 발전</strong> 이야기를 재미있게 표현하는 능력이 커지고 있어요!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// MAIN APP
export default function App() {
  const [screen, setScreen] = useState('splash');
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [soundbookMode, setSoundbookMode] = useState(null);
  const [readingBook, setReadingBook] = useState(null);
  const [interactiveBook, setInteractiveBook] = useState(null);
  const [childData, setChildData] = useState({ name: '친구', age: 4, avatar: '🦁' });
  const appState = useAppState();

  const handleComplete = (logData) => { appState.addLog(logData); appState.addStamp(); appState.addCoins(20); setScreen('home'); };

  const handleNavigate = (newScreen, params = {}) => {
    if (params.bookId) {
      setSelectedBookId(params.bookId);
    }
    if (params.mode) {
      setSoundbookMode(params.mode);
    } else {
      setSoundbookMode(null);
    }
    // 'soundbook'을 'soundbook-page'로, 'interactive'를 'read-together'로 매핑
    // 단, mode가 'voice-setup'이면 SoundBookScreen으로 이동 (VoiceSetup 컴포넌트 표시)
    if (newScreen === 'soundbook') {
      if (params.mode === 'voice-setup') {
        setScreen('soundbook');
      } else {
        setScreen('soundbook-page');
      }
    } else if (newScreen === 'interactive') {
      setScreen('read-together');
    } else {
      setScreen(newScreen);
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 'splash': return <SplashScreen onComplete={() => setScreen('login')} />;
      case 'login': return <LoginScreen onLogin={() => setScreen('home')} onSignup={() => setScreen('onboarding')} />;
      case 'onboarding': return <OnboardingFlow onComplete={() => setScreen('home')} setChildData={setChildData} />;
      case 'home': return <HomeScreen childName={childData.name} avatar={childData.avatar} coins={appState.coins} stamps={appState.stamps} equippedItems={appState.equippedItems} onNavigate={handleNavigate} />;
      case 'book-selection': return <BookSelectionScreen onBack={() => setScreen('home')} bookId={selectedBookId} onNavigate={handleNavigate} />;
      case 'studio': return <StudioFlow onBack={() => setScreen('home')} onComplete={handleComplete} childName={childData.name} />;
      case 'character': return <CharacterCustomize onBack={() => setScreen('home')} avatar={childData.avatar} stamps={appState.stamps} setStamps={appState.setStamps} ownedItems={appState.ownedItems} setOwnedItems={appState.setOwnedItems} equippedItems={appState.equippedItems} setEquippedItems={appState.setEquippedItems} />;
      case 'report': return <ParentReport onBack={() => setScreen('home')} logs={appState.logs} childName={childData.name} onNavigate={handleNavigate} />;
      case 'soundbook': return <SoundBookScreen onBack={() => { setScreen('home'); setSoundbookMode(null); }} childName={childData.name} initialMode={soundbookMode} />;
      case 'interactive': return (
        <div style={{ width: '100%', height: '100%', background: COLORS.warm, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 80, marginBottom: 20 }}>🚧</div>
          <h2 style={{ color: COLORS.text, margin: '0 0 20px' }}>함께 읽기 준비중!</h2>
          <button onClick={() => setScreen('home')} style={{ padding: '14px 40px', background: COLORS.primary, color: 'white', border: 'none', borderRadius: 20, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>← 홈으로</button>
        </div>
      );
      case 'soundbook-page': return (
        <SoundbookPage 
          onBack={() => setScreen('home')} 
          onVoiceSetup={() => {
            setScreen('soundbook');
            setSoundbookMode('main');
          }}
          onStartReading={(book, voice) => {
            setReadingBook({ book, voice });
            setScreen('reading');
          }}
        />
      );
      case 'reading': return (
        <ReadingScreen 
          onBack={() => setScreen('soundbook-page')}
          bookTitle={readingBook?.book?.title || '아모스 할아버지의 눈 오는 날'}
          selectedVoice={readingBook?.voice || 'mom'}
        />
      );
      case 'read-together': return (
        <ReadTogetherPage
          onBack={() => setScreen('home')}
          onStartReading={(book, character) => {
            setInteractiveBook({ book, character });
            setScreen('book-detail');
          }}
        />
      );
      case 'book-detail': return (
        <BookDetailPage
          book={interactiveBook?.book}
          onBack={() => setScreen('read-together')}
          onStartReading={(book) => {
            setScreen('interactive-reading');
          }}
          onContinueReading={(book) => {
            setScreen('interactive-reading');
          }}
        />
      );
      case 'interactive-reading': return (
        <InteractiveReadingPage
          onBack={() => setScreen('book-detail')}
          bookTitle={interactiveBook?.book?.title || '크리스마스에는 코끼리 버스'}
        />
      );
      default: return <HomeScreen childName={childData.name} avatar={childData.avatar} coins={appState.coins} stamps={appState.stamps} onNavigate={setScreen} />;
    }
  };

  return (
    <div style={{ width: 900, height: 600, background: '#000', borderRadius: 24, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.4)', margin: '0 auto', fontFamily: '-apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, system-ui, sans-serif' }}>
      {renderScreen()}
    </div>
  );
}