import React from 'react';
import './BookDetailPage.css';

// 인라인 SVG 아이콘 컴포넌트들
const IconChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);

const IconPlay = ({ fill = "none" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
);

const IconBookmark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
);

const IconInfo = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
);

const IconVolume2 = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
);

const BookDetailPage = ({ book, onBack, onStartReading, onContinueReading }) => {
  // 기본 책 정보 (크리스마스에는 코끼리 버스)
  const bookInfo = {
    title: book?.title || '크리스마스에는 코끼리 버스',
    author: book?.author || '모토야스 게이지',
    ageRange: book?.ageRange || '3세 이상',
    coverImage: book?.coverImage || '/read-together-books/코끼리_표지.png',
    description: book?.description || '산타 할아버지가 만든 특별한 코끼리 버스를 타고 친구들을 만나러 떠나요!'
  };

  return (
    <div className="book-detail-page">
      {/* 상단 뒤로가기 버튼 */}
      <button className="book-detail-back-btn" onClick={onBack}>
        <IconChevronLeft />
      </button>

      <div className="book-detail-card">
        {/* 왼쪽: 책 표지 영역 */}
        <div className="book-cover-section">
          <div className="book-cover-wrapper">
            <img
              src={bookInfo.coverImage}
              alt={bookInfo.title}
              className="book-cover-image"
              onError={(e) => {
                e.target.style.background = '#f0f0f0';
              }}
            />
          </div>
        </div>

        {/* 오른쪽: 정보 및 액션 영역 */}
        <div className="book-info-section">
          <div className="book-info-header">
            <span className="book-age-badge">{bookInfo.ageRange} 추천</span>
            <h1 className="book-title">{bookInfo.title}</h1>
            <p className="book-author">{bookInfo.author} 글 · 그림</p>
          </div>

          <div className="book-description-box">
            <p className="book-description">{bookInfo.description}</p>
          </div>

          {/* 버튼 그룹 */}
          <div className="reading-buttons">
            <button
              className="btn-start-reading"
              onClick={() => onStartReading && onStartReading(book)}
            >
              <IconPlay fill="white" />
              처음부터 읽기
            </button>

            <button
              className="btn-continue-reading"
              onClick={() => onContinueReading && onContinueReading(book)}
            >
              <IconBookmark />
              이어 읽기
            </button>
          </div>

          {/* 하단 부가 정보 */}
          <div className="book-extra-info">
            <div className="extra-info-item">
              <IconInfo size={18} />
              <span>독후활동 포함</span>
            </div>
            <div className="extra-info-item">
              <IconVolume2 size={18} />
              <span>오디오 북 지원</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;
