import React, { useState } from 'react';
import './InteractiveScreen.css';

const InteractiveScreen = ({ onBack, bookTitle = '아모스 할아버지의 눈 오는 날', characterName = '레오' }) => {
  const [currentPage, setCurrentPage] = useState(0); // 0부터 시작하는 페이지 인덱스

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    // 총 페이지 수에 맞게 조정 (예: 8페이지)
    if (currentPage < 7) {
      setCurrentPage(currentPage + 1);
    }
  };

  // 단일 페이지 이미지 경로 계산
  // 페이지 번호는 1부터 시작 (page1.png, page2.png, ...)
  const getPageImage = () => {
    const pageNumber = currentPage + 1;
    return `/interactive-screen-images/page${pageNumber}.png`;
  };

  return (
    <div className="interactive-screen">
      {/* 헤더 */}
      <header className="interactive-header">
        <div className="interactive-header-left">
          <button className="interactive-back-button" onClick={onBack} aria-label="뒤로가기">
            <img
              src="/interactive-screen-images/back-icon.png"
              alt="뒤로가기"
              className="interactive-back-icon-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '←';
              }}
            />
          </button>
          <h1 className="interactive-book-title">{bookTitle}</h1>
        </div>
        <button className="interactive-menu-button" aria-label="메뉴">
          <img
            src="/interactive-screen-images/menu-icon.png"
            alt="메뉴"
            className="interactive-menu-icon-img"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.textContent = '⋮';
            }}
          />
        </button>
      </header>

      {/* 본문 영역 (책 페이지) */}
      <div className="interactive-book-content">
        <div className="interactive-page">
          <div className="interactive-page-image-container">
            <img
              src={getPageImage()}
              alt={`${bookTitle} 페이지 ${currentPage + 1}`}
              className="interactive-page-image"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div class="interactive-image-error">이미지 없음</div>';
              }}
            />
          </div>
        </div>
      </div>

      {/* 하단 컨트롤 */}
      <div className="interactive-bottom-controls">
        <button
          className="interactive-nav-btn interactive-nav-left"
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          aria-label="이전 페이지"
        >
          <img
            src="/interactive-screen-images/arrow-left.png"
            alt="이전 페이지"
            className="interactive-nav-icon-img"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.textContent = '←';
            }}
          />
        </button>

        <div className="interactive-page-counter">
          <span className="interactive-current-page">{String(currentPage + 1).padStart(2, '0')}</span>
          <span className="interactive-page-separator"> / </span>
          <span className="interactive-total-pages">{String(8).padStart(2, '0')}</span>
        </div>

        <button
          className="interactive-nav-btn interactive-nav-right"
          onClick={handleNextPage}
          disabled={currentPage >= 7}
          aria-label="다음 페이지"
        >
          <img
            src="/interactive-screen-images/arrow-right.png"
            alt="다음 페이지"
            className="interactive-nav-icon-img"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.textContent = '→';
            }}
          />
        </button>
      </div>
    </div>
  );
};

export default InteractiveScreen;

