import React, { useState, useEffect, useRef } from 'react';
import './InteractiveReadingPage.css';

// 책 데이터 - 페이지 ID 기반으로 분기 가능
const bookPages = {
  '1': {
    id: '1',
    image: '/interactive-books/elephant-bus/1.png',
    narration: ["이곳은 산타 할아버지의 장난감 공장이에요."],
    next: '2'
  },
  '2': {
    id: '2',
    image: '/interactive-books/elephant-bus/2.jpg',
    narration: [
      "산타 할아버지가 새로 만든 코끼리 버스예요!",
      "벽에는 알록달록한 리본들이 가득 걸려 있네요."
    ],
    next: '3'
  },
  '3': {
    id: '3',
    image: '/interactive-books/elephant-bus/2_1.jpg',
    narration: [],
    speechBubble: {
      character: '코끼리',
      text: "어떤 색깔 리본을 달아주면 더 멋져질까요?"
    },
    recordingPrompt: true,
    next: '4'
  },
  '4': {
    id: '4',
    image: '/interactive-books/elephant-bus/2_2.png',
    narration: [],
    speechBubble: {
      character: '코끼리',
      text: "저 어때요? 멋있나요?"
    },
    next: '5'
  },
  '5': {
    id: '5',
    image: '/interactive-books/elephant-bus/4.png',
    narration: [
      "오늘은 코끼리 버스를 타고 신나는 나들이를 갈 거예요.",
      "지도를 보니 별 모양 정류장이 아주 많네요!",
      "먼저 누구 집을 들릴까요?"
    ],
    next: '6'
  },
  '6': {
    id: '6',
    image: '/interactive-books/elephant-bus/4.png',
    narration: [],
    animalChoice: true
    // next는 동물 선택에 따라 결정됨
  },
  '7_bear': {
    id: '7_bear',
    image: '/interactive-books/elephant-bus/BEARHOUSE.png',
    narration: [
      "제일 먼저 찾은 곳은 곰네 집이에요.",
      "쿵쾅쿵쾅, 뿌우!"
    ],
    next: null
  },
  '7_turtle': {
    id: '7_turtle',
    image: '/interactive-books/elephant-bus/TUTLEHOUSE.png',
    narration: [
      "제일 먼저 찾은 곳은 물 속 거북이네 집이에요.",
      "첨벙첨벙, 뿌우!"
    ],
    next: null
  }
};

// 페이지 순서 (히스토리 관리용)
const pageOrder = ['1', '2', '3', '4', '5', '6'];

const ribbonOptions = [
  { id: 'red', label: '빨간색', image: '/interactive-books/elephant-bus/ribbon_red.jpg' },
  { id: 'yellow', label: '노란색', image: '/interactive-books/elephant-bus/ribbon_yellow.jpg' },
  { id: 'blue', label: '파란색', image: '/interactive-books/elephant-bus/ribbon_blue.jpg' },
  { id: 'green', label: '초록색', image: '/interactive-books/elephant-bus/ribbon_green.jpg' }
];

const animalOptions = [
  { id: 'bat', label: '박쥐', image: '/interactive-books/elephant-bus/bat.png' },
  { id: 'bear', label: '곰', image: '/interactive-books/elephant-bus/bear.png' },
  { id: 'turtle', label: '거북이', image: '/interactive-books/elephant-bus/tutle.png' }
];

const InteractiveReadingPage = ({ onBack, bookTitle }) => {
  const [currentPageId, setCurrentPageId] = useState('1');
  const [pageHistory, setPageHistory] = useState(['1']);
  const [selectedRibbon, setSelectedRibbon] = useState(null);
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentNarrationIndex, setCurrentNarrationIndex] = useState(0);
  const speechSynthRef = useRef(null);
  const page = bookPages[currentPageId];

  // TTS로 나레이션 읽기
  const speakNarration = (texts) => {
    if (!texts || texts.length === 0) return;

    // 이전 음성 중지
    window.speechSynthesis.cancel();

    let index = 0;
    setIsSpeaking(true);
    setCurrentNarrationIndex(0);

    const speakNext = () => {
      if (index >= texts.length) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(texts[index]);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.9; // 약간 느리게
      utterance.pitch = 1.1; // 약간 높게 (아이들용)

      // 한국어 음성 찾기
      const voices = window.speechSynthesis.getVoices();
      const koreanVoice = voices.find(voice => voice.lang.includes('ko'));
      if (koreanVoice) {
        utterance.voice = koreanVoice;
      }

      utterance.onstart = () => {
        setCurrentNarrationIndex(index);
      };

      utterance.onend = () => {
        index++;
        if (index < texts.length) {
          setTimeout(speakNext, 300); // 문장 사이 짧은 간격
        } else {
          setIsSpeaking(false);
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      speechSynthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  };

  // 음성 중지
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // 페이지 변경 시 자동으로 나레이션 읽기
  useEffect(() => {
    // 음성 목록 로드 대기
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    // 페이지에 나레이션이 있으면 자동 재생
    if (page.narration && page.narration.length > 0) {
      const timer = setTimeout(() => {
        speakNarration(page.narration);
      }, 500); // 페이지 전환 후 0.5초 대기
      return () => clearTimeout(timer);
    }

    // 말풍선이 있으면 말풍선 텍스트 읽기
    if (page.speechBubble) {
      const timer = setTimeout(() => {
        speakNarration([page.speechBubble.text]);
      }, 500);
      return () => clearTimeout(timer);
    }

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentPageId]);

  // 컴포넌트 언마운트 시 음성 중지
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const goToNextPage = () => {
    if (page.next) {
      setPageHistory([...pageHistory, page.next]);
      setCurrentPageId(page.next);
    }
  };

  const goToPrevPage = () => {
    if (pageHistory.length > 1) {
      const newHistory = [...pageHistory];
      newHistory.pop();
      setPageHistory(newHistory);
      setCurrentPageId(newHistory[newHistory.length - 1]);
    }
  };

  const goToPage = (pageId) => {
    setPageHistory([...pageHistory, pageId]);
    setCurrentPageId(pageId);
  };

  const handleRibbonSelect = (ribbonId) => {
    setSelectedRibbon(ribbonId);
    // 리본 선택 후 다음 페이지로 이동
    setTimeout(() => {
      goToNextPage();
    }, 500);
  };

  const handleAnimalSelect = (animalId) => {
    setSelectedAnimal(animalId);
    // 동물 선택에 따라 다른 페이지로 이동
    let nextPageId = '7_bear'; // 기본값
    if (animalId === 'bear') {
      nextPageId = '7_bear';
    } else if (animalId === 'turtle') {
      nextPageId = '7_turtle';
    } else if (animalId === 'bat') {
      nextPageId = '7_bear'; // 박쥐는 일단 곰 페이지로 (나중에 추가 가능)
    }
    setTimeout(() => {
      goToPage(nextPageId);
    }, 500);
  };

  return (
    <div className="interactive-reading-page">
      {/* 책 이미지 영역 */}
      <div className={`book-image-container ${page.fullImage ? 'full-image' : ''}`}>
        <img
          src={page.image}
          alt={`페이지 ${page.page}`}
          className={`book-page-image ${page.fullImage ? 'full' : ''}`}
        />

        {/* 말풍선 */}
        {page.speechBubble && (
          <div className={`speech-bubble ${page.id === '4' ? 'page-4' : ''}`}>
            <span className="speech-bubble-text">{page.speechBubble.text}</span>
            <div className="speech-bubble-tail"></div>
          </div>
        )}
      </div>

      {/* 내레이션 영역 */}
      {page.narration.length > 0 && (
        <div className="narration-container">
          {page.narration.map((text, index) => (
            <p
              key={index}
              className={`narration-text ${currentNarrationIndex === index && isSpeaking ? 'speaking' : ''}`}
            >
              {text}
            </p>
          ))}
          <button
            className="narration-control-btn"
            onClick={() => isSpeaking ? stopSpeaking() : speakNarration(page.narration)}
          >
            {isSpeaking ? '⏹ 정지' : '🔊 다시 듣기'}
          </button>
        </div>
      )}

      {/* 녹음 버튼 패널 */}
      {page.recordingPrompt && (
        <div className="recording-panel">
          <button
            className="recording-btn"
            onClick={() => {
              // 녹음 기능 - 추후 구현
              console.log('녹음 시작');
              // 녹음 완료 후 다음 페이지로 이동
              setTimeout(() => {
                goToNextPage();
              }, 1000);
            }}
          >
            🎤 녹음하기
          </button>
        </div>
      )}

      {/* 동물 선택 패널 */}
      {page.animalChoice && (
        <div className="animal-choice-panel">
          <div className="animal-choice-header">
            <span>누구 집을 먼저 들릴까요?</span>
          </div>
          <div className="animal-options">
            {animalOptions.map((animal) => (
              <button
                key={animal.id}
                className={`animal-option ${selectedAnimal === animal.id ? 'selected' : ''}`}
                onClick={() => handleAnimalSelect(animal.id)}
              >
                <img src={animal.image} alt={animal.label} className="animal-image" />
                <span className="animal-label">{animal.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 네비게이션 */}
      <div className="page-navigation">
        <button
          className="nav-btn nav-prev"
          onClick={pageHistory.length === 1 ? onBack : goToPrevPage}
        >
          {pageHistory.length === 1 ? '← 나가기' : '← 이전'}
        </button>

        <span className="page-indicator">
          {pageHistory.length} 페이지
        </span>

        <button
          className="nav-btn nav-next"
          onClick={goToNextPage}
          disabled={!page.next}
        >
          다음 →
        </button>
      </div>
    </div>
  );
};

export default InteractiveReadingPage;
