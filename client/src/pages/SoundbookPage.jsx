import React, { useState } from 'react';
import './SoundbookPage.css';

// SoundbookPage 전용 책 이미지 경로
// 이미지 파일을 public/soundbook-books/ 폴더에 추가하세요
// 파일명 예시: soundbook-book1.png, soundbook-book2.png 등
const bookImages = [
  '/soundbook-books/soundbook-book1.png',  // 꼬물꼬물 눈송이
  '/soundbook-books/soundbook-book2.png',  // 제주 감귤 토끼
  '/soundbook-books/soundbook-book3.png',  // 엄마가 유령이 되었어!
  '/soundbook-books/soundbook-book4.png',  // 아모스 할아버지의 눈 오는 날
  '/soundbook-books/soundbook-book5.png',  // 고슴도치 의사 선생님 숲속 병원으로 오세요
  '/soundbook-books/soundbook-book6.png',  // 크리스마스에는 코끼리 버스
  '/soundbook-books/soundbook-book7.png',  // 메리식당
  '/soundbook-books/soundbook-book8.png',  // 마음 빵 상점
  '/soundbook-books/soundbook-book9.png',  // 몽글몽글 숲속 요리사
  '/soundbook-books/soundbook-book10.png', // 구름빵: 약속은 지켜야 해
];

const SoundbookPage = ({ onBack, onVoiceSetup, onStartReading }) => {
  const [selectedTab, setSelectedTab] = useState('전체');
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedVoice, setSelectedVoice] = useState(null);

  const tabs = ['전체', '엄마 목소리', '아빠 목소리', '자기 전'];

  const books = [
    { id: 1, title: '꼬물꼬물 눈송이', image: bookImages[0] },
    { id: 2, title: '제주 감귤 토끼', image: bookImages[1] },
    { id: 3, title: '엄마가 유령이 되었어!', image: bookImages[2] },
    { id: 4, title: '아모스 할아버지의 눈 오는 날', image: bookImages[3] },
    { id: 5, title: '고슴도치 의사 선생님 숲속 병원으로 오세요', image: bookImages[4] },
    { id: 6, title: '크리스마스에는 코끼리 버스', image: bookImages[5] },
    { id: 7, title: '메리식당', image: bookImages[6] },
    { id: 8, title: '마음 빵 상점', image: bookImages[7] },
    { id: 9, title: '몽글몽글 숲속 요리사', image: bookImages[8] },
    { id: 10, title: '구름빵: 약속은 지켜야 해', image: bookImages[9] },
  ];

  return (
    <div className="soundbook-home" data-name="A-1_soundbook_home">
      {/* 헤더 */}
      <header className="soundbook-header">
        <div className="header-left">
          <button className="back-button" aria-label="뒤로가기" onClick={onBack}>
            ←
          </button>
          <h1 className="page-title">엄마 목소리로 읽기</h1>
        </div>
        <div className="header-right">
          <span className="voice-set-text">보이스설정</span>
          <button className="voice-set-button" aria-label="보이스설정" onClick={onVoiceSetup}>
            <img 
              src="/reading-screen-images/microphone.png" 
              alt="마이크"
              className="microphone-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '🎤';
              }}
            />
          </button>
        </div>
      </header>

      {/* 필터 탭 컨테이너 */}
      <div className="filter-tabs-container">
        <div className="filter-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`filter-tab ${selectedTab === tab ? 'active' : ''}`}
              onClick={() => setSelectedTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* 책 목록 */}
      <div className="book-list-container">
        {/* 첫 번째 행 */}
        <div className="book-row">
          {books.slice(0, 5).map((book) => (
            <div key={book.id} className="book-item" onClick={() => setSelectedBook(book)}>
              <div className="book-image-wrapper">
                <img src={book.image} alt={book.title} className="book-image" />
              </div>
              <p className="book-title">{book.title}</p>
            </div>
          ))}
        </div>

        {/* 두 번째 행 */}
        <div className="book-row">
          {books.slice(5, 10).map((book) => (
            <div key={book.id} className="book-item" onClick={() => setSelectedBook(book)}>
              <div className="book-image-wrapper">
                <img src={book.image} alt={book.title} className="book-image" />
              </div>
              <p className="book-title">{book.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 팝업 모달 */}
      {selectedBook && (
        <div className="voice-popup-overlay" onClick={() => setSelectedBook(null)}>
          <div className="voice-popup-container" onClick={(e) => e.stopPropagation()}>
            {/* 헤더 */}
            <div className="voice-popup-header">
              <h2 className="voice-popup-title">누구 목소리로 들어볼까?</h2>
              <button className="voice-popup-close" onClick={() => setSelectedBook(null)}>
                ✕
              </button>
            </div>

            {/* 목소리 선택 카드들 */}
            <div className="voice-cards-container">
              {/* 엄마 목소리 카드 */}
              <div 
                className={`voice-card ${selectedVoice === 'mom' ? 'selected' : ''}`}
                onClick={() => setSelectedVoice(selectedVoice === 'mom' ? null : 'mom')}
              >
                {selectedVoice === 'mom' && (
                  <div className="voice-check-mark">✓</div>
                )}
                <div className="voice-profile-img">
                  <div className="voice-profile-circle">
                    <img 
                      src="/reading-screen-images/voice-mom.png" 
                      alt="엄마 목소리"
                      className="voice-profile-image"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="voice-profile-placeholder">👩</div>';
                      }}
                    />
                  </div>
                </div>
                <div className="voice-card-content">
                  <h3 className="voice-card-title">엄마 목소리</h3>
                  <p className="voice-card-description">
                    따뜻하고 포근한<br />
                    엄마 목소리로 읽어줄게!
                  </p>
                  <button 
                    className="voice-preview-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      // 미리듣기 기능 구현
                    }}
                  >
                    ▶️ 미리듣기
                  </button>
                </div>
              </div>

              {/* 아빠 목소리 카드 */}
              <div 
                className={`voice-card ${selectedVoice === 'dad' ? 'selected' : ''}`}
                onClick={() => setSelectedVoice(selectedVoice === 'dad' ? null : 'dad')}
              >
                {selectedVoice === 'dad' && (
                  <div className="voice-check-mark">✓</div>
                )}
                <div className="voice-profile-img">
                  <div className="voice-profile-circle">
                    <img 
                      src="/reading-screen-images/voice-dad.png" 
                      alt="아빠 목소리"
                      className="voice-profile-image"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = '<div class="voice-profile-placeholder">👨</div>';
                      }}
                    />
                  </div>
                </div>
                <div className="voice-card-content">
                  <h3 className="voice-card-title">아빠 목소리</h3>
                  <p className="voice-card-description">
                    든든하고 편안한<br />
                    아빠 목소리로 읽어줄까?
                  </p>
                  <button 
                    className="voice-preview-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      // 미리듣기 기능 구현
                    }}
                  >
                    ▶️ 미리듣기
                  </button>
                </div>
              </div>
            </div>

            {/* 하단 버튼 */}
            <button 
              className={`voice-select-btn ${selectedVoice ? 'active' : ''}`}
              disabled={!selectedVoice}
              onClick={() => {
                if (selectedVoice) {
                  // 목소리 선택 완료 처리 - 읽기 화면으로 이동
                  if (onStartReading) {
                    onStartReading(selectedBook, selectedVoice);
                  }
                  setSelectedBook(null);
                  setSelectedVoice(null);
                }
              }}
            >
              {selectedVoice ? '사운드북 읽기' : '목소리를 선택해주세요'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SoundbookPage;

