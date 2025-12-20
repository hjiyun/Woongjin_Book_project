import React, { useState } from 'react';
import './ReadTogetherPage.css';

const ReadTogetherPage = ({ onBack, onStartReading }) => {
  const [selectedTab, setSelectedTab] = useState('전체');

  const categories = ['전체', '용감한 모험가', '다정한 우리 가족', '웃음 팡팡 이야기', '내 마음이 궁금해'];

  const books = [
    { id: 1, title: '사자가 아기를 만났어', image: '/read-together-books/togetherbook1.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook1.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 2, title: '제주 감귤 토끼', image: '/read-together-books/togetherbook2.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook2.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 3, title: '엄마가 유령이 되었어!', image: '/read-together-books/togetherbook3.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook3.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 4, title: '아모스 할아버지의 눈 오는 날', image: '/read-together-books/togetherbook4.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook4.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 5, title: '고슴도치 의사 선생님 숲속 병원으로 오세요', image: '/read-together-books/togetherbook5.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook5.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 6, title: '크리스마스에는 코끼리 버스', image: '/read-together-books/togetherbook6.png', author: '모토야스 게이지', ageRange: '3세 이상', coverImage: '/read-together-books/코끼리_표지.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' }, relatedBooks: [{ id: 101, title: '토토와 해적 탐험', thumbnail: '/read-together-books/togetherbook1.png' }] },
    { id: 7, title: '메리식당', image: '/read-together-books/togetherbook7.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook7.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 8, title: '마음 빵 상점', image: '/read-together-books/togetherbook8.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook8.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 9, title: '몽글몽글 숲속 요리사', image: '/read-together-books/togetherbook9.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook9.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } },
    { id: 10, title: '구름빵: 약속은 지켜야 해', image: '/read-together-books/togetherbook10.png', author: '작가명', ageRange: '3세 이상', coverImage: '/read-together-books/togetherbook10.png', character: { name: '레오', greeting: '안녕 난 레오야!', description: '용감하고 친절한 숲속의 왕 레오에요', image: '/read-together-books/character-leo.png' } }
  ];

  const handleBookClick = (book) => {
    if (onStartReading) {
      onStartReading(book, book.character);
    }
  };

  return (
    <div className="read-together-home">
      {/* 헤더 */}
      <header className="read-together-header">
        <div className="header-left">
          <button className="back-button" aria-label="뒤로가기" onClick={onBack}>
            ←
          </button>
          <h1 className="page-title">친구랑 함께읽기</h1>
        </div>
      </header>

      {/* 필터 탭 컨테이너 */}
      <div className="filter-tabs-container">
        <div className="filter-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-tab ${selectedTab === category ? 'active' : ''}`}
              onClick={() => setSelectedTab(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 책 목록 */}
      <div className="book-list-container">
        <div className="book-grid">
          {books.map((book) => (
            <div 
              key={book.id} 
              className="book-item"
              onClick={() => handleBookClick(book)}
            >
              <div className="book-image-wrapper">
                <img 
                  src={book.image} 
                  alt={book.title}
                  className="book-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div style="width: 100%; height: 100%; background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #999; font-size: 14px;">이미지 없음</div>';
                  }}
                />
              </div>
              <div className="book-title-container">
                <p className="book-title">{book.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReadTogetherPage;

