import React, { useState, useEffect, useRef } from 'react';
import './ReadingScreen.css';

const ReadingScreen = ({ onBack, bookTitle = '꼬물꼬물 눈송이', selectedVoice = 'mom' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0: 목소리 안내 페이지, 1부터: 실제 책 페이지
  const [currentSentence, setCurrentSentence] = useState(0); // 현재 표시 중인 문장 인덱스
  const [currentTime, setCurrentTime] = useState(15); // 초 단위
  const [totalTime, setTotalTime] = useState(308); // 초 단위 (05:08)
  const [progress, setProgress] = useState(4.87); // 퍼센트

  // 목소리 정보
  const voiceInfo = {
    mom: {
      name: '엄마 목소리',
      description: '따뜻하고 포근한 엄마 목소리로 읽어줄게!',
      emoji: '👩',
      image: '/reading-screen-images/voice-mom.png'
    },
    dad: {
      name: '아빠 목소리',
      description: '든든하고 편안한 아빠 목소리로 읽어줄까?',
      emoji: '👨',
      image: '/reading-screen-images/voice-dad.png'
    }
  };

  const voice = voiceInfo[selectedVoice] || voiceInfo.mom;

  // 각 페이지의 텍스트 데이터 (문장 단위로 구분)
  // 각 문장은 [텍스트, 표시 시간(초)] 형태로 저장
  // 나중에 음성 기능을 붙일 때는 실제 음성 재생 시간으로 교체 가능
  const pageTexts = {
    0: [
      ['꼬물꼬물 눈송이', 3]
    ],
    1: [
      ['밖이 사르르 하얘지고, 창문에 작은 눈송이가 톡! 앉았어요.', 5],
      ['“안녕?” 하고 눈송이가 인사하는 것 같아요.', 4],
      ['엄마가 말했어요. “우리도 인사해 볼까?”', 4],
      ['아기는 손바닥을 창문에 찰싹! 붙였어요.', 5],
    ],
    2: [
      ['“밖에 나가 볼까? 엄마가 꼭 안고 갈게.”', 6],
      ['밖에 나오자 눈이 송송송 떨어졌어요.', 5],
      ['아기가 손을 내밀자 눈송이 하나가 손바닥에 앉았어요', 6],
      ['“앗 차가워!” 하니, 눈송이가 사르륵 녹아 버렸어요.', 5],
    ],
    3: [
      ['엄마가 말했어요. “눈은 차갑지만, 우리 마음은 따뜻해.”', 5],
      ['아기는 엄마 품에 쏙! 얼굴을 묻었어요.', 6],
      ['엄마 품이 포근포근 이불 같았어요.', 5],
      ['집에 들어오니 코끝이 간질간질!', 5],
      ['“오늘 눈송이랑 인사했지? 내일도 만나자.”', 5],
    ]
  };

  // 타이머 ref (나중에 음성 기능과 교체 가능)
  const sentenceTimerRef = useRef(null);

  // 시간 포맷팅 함수 (초를 mm:ss로 변환)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // 자막 자동 넘김 효과 (음성 기능 없을 때 사용)
  useEffect(() => {
    // 재생 중이고 현재 페이지에 텍스트가 있을 때만 타이머 실행
    if (isPlaying && pageTexts[currentPage] && pageTexts[currentPage].length > 0) {
      const currentTextData = pageTexts[currentPage][currentSentence];
      const displayTime = Array.isArray(currentTextData) ? currentTextData[1] : 5; // 기본 5초

      sentenceTimerRef.current = setTimeout(() => {
        const maxSentence = pageTexts[currentPage].length - 1;
        if (currentSentence < maxSentence) {
          // 다음 문장으로 이동
          setCurrentSentence(currentSentence + 1);
        } else {
          // 마지막 문장이면 다음 페이지로 자동 이동
          // 총 4개 화면: 페이지 0(목소리 안내), 1, 2, 3
          if (currentPage < 3) {
            setCurrentPage(currentPage + 1);
            setCurrentSentence(0);
          } else {
            // 마지막 페이지면 일시정지
            setIsPlaying(false);
          }
        }
      }, displayTime * 1000);

      return () => {
        if (sentenceTimerRef.current) {
          clearTimeout(sentenceTimerRef.current);
        }
      };
    } else {
      // 일시정지 시 타이머 정리
      if (sentenceTimerRef.current) {
        clearTimeout(sentenceTimerRef.current);
        sentenceTimerRef.current = null;
      }
    }
  }, [isPlaying, currentPage, currentSentence]);

  // 페이지 변경 시 첫 문장으로 리셋
  useEffect(() => {
    setCurrentSentence(0);
  }, [currentPage]);

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    setProgress(Math.min(100, Math.max(0, percentage)));
    setCurrentTime(Math.floor((percentage / 100) * totalTime));
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      // useEffect에서 자동으로 currentSentence를 0으로 리셋
    }
  };

  const handleNextPage = () => {
    // 총 8페이지: 목소리 안내 페이지(0) + 실제 책 페이지 3개(1~3)
    // 페이지 0: 목소리 안내 (왼쪽), book-page2.png (오른쪽)
    // 페이지 1: book-page3.png (왼쪽), book-page4.png (오른쪽)
    // 페이지 2: book-page5.png (왼쪽), book-page6.png (오른쪽)
    // 페이지 3: book-page7.png (왼쪽), book-page8.png (오른쪽)
    if (currentPage < 3) {
      setCurrentPage(currentPage + 1);
      // useEffect에서 자동으로 currentSentence를 0으로 리셋
    }
  };

  // 페이지에 따른 이미지 경로 계산
  // 총 8페이지: 목소리 안내 페이지(0) + 실제 책 페이지 3개(1~3)
  // 페이지 0: 목소리 안내 (왼쪽), book-page2.png (오른쪽)
  // 페이지 1: book-page3.png (왼쪽), book-page4.png (오른쪽)
  // 페이지 2: book-page5.png (왼쪽), book-page6.png (오른쪽)
  // 페이지 3: book-page7.png (왼쪽), book-page8.png (오른쪽)
  const getLeftPageImage = () => {
    if (currentPage === 0) return null; // 목소리 안내 페이지
    // 홀수 페이지: book-page3.png, book-page5.png, book-page7.png
    const pageNumber = currentPage * 2 + 1; // 페이지 1일 때 3, 페이지 2일 때 5, 페이지 3일 때 7
    return `/reading-screen-images/book-page${pageNumber}.png`;
  };

  const getRightPageImage = () => {
    // 짝수 페이지: book-page2.png, book-page4.png, book-page6.png, book-page8.png
    // 페이지 0일 때: book-page2.png (2)
    // 페이지 1일 때: book-page4.png (4)
    // 페이지 2일 때: book-page6.png (6)
    // 페이지 3일 때: book-page8.png (8)
    const pageNumber = (currentPage + 1) * 2; // 2, 4, 6, 8
    return `/reading-screen-images/book-page${pageNumber}.png`;
  };

  return (
    <div className="reading-screen">
      {/* 상단 헤더 */}
      <header className="reading-header">
        <div className="header-left">
          <button className="back-button" onClick={onBack} aria-label="뒤로가기">
            <img 
              src="/reading-screen-images/back-white.png" 
              alt="뒤로가기"
              className="back-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '←';
              }}
            />
          </button>
          <h1 className="book-title-header">{bookTitle}</h1>
        </div>
        <div className="header-right">
          <div className="auto-play-toggle">
            <span className="auto-play-text">다음 책 자동 재생</span>
            <button 
              className={`toggle-switch ${isAutoPlay ? 'active' : ''}`}
              onClick={() => setIsAutoPlay(!isAutoPlay)}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
          <button 
            className="header-icon-btn" 
            aria-label={isLocked ? '잠금 해제' : '잠금'}
            onClick={() => setIsLocked(!isLocked)}
          >
            <img 
              src={`/reading-screen-images/${isLocked ? 'lock-closed' : 'lock-open'}.png`}
              alt={isLocked ? '잠금' : '잠금 해제'}
              className="header-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = isLocked ? '🔒' : '🔓';
              }}
            />
          </button>
          <button className="header-icon-btn" aria-label="메뉴">
            <img 
              src="/reading-screen-images/menu.png" 
              alt="메뉴"
              className="header-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '⋮';
              }}
            />
          </button>
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <div 
        className="reading-content"
        onClick={() => setShowControls(!showControls)}
      >
        {/* 왼쪽 페이지 */}
        <div className="book-page page-left">
          {currentPage === 0 ? (
            // 목소리 안내 페이지
            <div className="voice-intro-page">
              <div className="voice-intro-content">
                <div className="voice-intro-icon">
                  <img 
                    src={voice.image} 
                    alt={voice.name}
                    className="voice-intro-icon-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.textContent = voice.emoji;
                    }}
                  />
                </div>
                <h2 className="voice-intro-title">{voice.name}로 읽어줄게!</h2>
                <p className="voice-intro-description">{voice.description}</p>
                <div className="voice-intro-decoration">
                  <div className="decoration-circle circle-1"></div>
                  <div className="decoration-circle circle-2"></div>
                  <div className="decoration-circle circle-3"></div>
                </div>
              </div>
            </div>
          ) : (
            // 책 페이지 이미지
            <div className="book-image-container">
              <img 
                src={getLeftPageImage()} 
                alt={`${bookTitle} 페이지 ${currentPage * 2 + 1}`}
                className="book-page-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div style="width: 100%; height: 100%; background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #999; font-size: 18px;">이미지 없음</div>';
                }}
              />
            </div>
          )}
        </div>

        {/* 오른쪽 페이지 (책 이미지) */}
        <div className="book-page page-right">
          <div className="book-image-container">
            <img 
              src={getRightPageImage()} 
              alt={`${bookTitle} 페이지 ${currentPage === 0 ? 2 : currentPage * 2 + 2}`}
              className="book-page-image"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="width: 100%; height: 100%; background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #999; font-size: 18px;">이미지 없음</div>';
              }}
            />
          </div>
        </div>

        {/* 중앙 재생 컨트롤 */}
        <div className={`center-controls ${showControls ? 'visible' : ''}`}>
          <button 
            className="nav-button nav-left" 
            aria-label="이전 페이지"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevPage();
            }}
            disabled={currentPage === 0}
          >
            ←
          </button>
          <button 
            className="play-button" 
            onClick={(e) => {
              e.stopPropagation();
              handlePlayPause();
            }} 
            aria-label={isPlaying ? '일시정지' : '재생'}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button 
            className="nav-button nav-right" 
            aria-label="다음 페이지"
            onClick={(e) => {
              e.stopPropagation();
              handleNextPage();
            }}
            disabled={currentPage >= 3}
          >
            →
          </button>
        </div>

        {/* 자막 영역 */}
        {pageTexts[currentPage] && pageTexts[currentPage].length > 0 && (
          <div className="subtitle-container" onClick={(e) => e.stopPropagation()}>
            <div className="subtitle-text">
              {Array.isArray(pageTexts[currentPage]?.[currentSentence]) 
                ? pageTexts[currentPage][currentSentence][0] 
                : pageTexts[currentPage]?.[currentSentence] || ''}
            </div>
          </div>
        )}
      </div>

      {/* 하단 컨트롤 바 */}
      <div className="reading-controls">
        <div className="repeat-control">
          <button 
            className={`repeat-button ${isRepeat ? 'active' : ''}`}
            onClick={() => setIsRepeat(!isRepeat)}
            aria-label="반복재생"
          >
            <img 
              src={`/reading-screen-images/${isRepeat ? 'replay_select' : 'replay_default'}.png`}
              alt="반복재생"
              className="repeat-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '🔄';
              }}
            />
          </button>
          <span className={`repeat-text ${isRepeat ? 'active' : ''}`}>반복재생</span>
        </div>

        <div className="progress-container">
          <span className="time-display">{formatTime(currentTime)}</span>
          <div className="progress-bar-wrapper" onClick={handleProgressClick}>
            <div className="progress-bar-bg"></div>
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            <div className="progress-handle" style={{ left: `${progress}%` }}></div>
          </div>
          <span className="time-display">{formatTime(totalTime)}</span>
        </div>
      </div>
    </div>
  );
};

export default ReadingScreen;

