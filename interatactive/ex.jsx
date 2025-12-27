import React, { useState } from 'react';

// 인라인 SVG 아이콘 컴포넌트들 (의존성 문제 해결)
const IconChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);

const IconPlay = ({ fill = "none" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
);

const IconBookmark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
);

const IconVolume2 = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
);

const IconInfo = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
);

const App = () => {
  const [isReading, setIsReading] = useState(false);

  // 책 데이터 설정
  const bookData = {
    title: "크리스마스에는 코끼리 버스",
    author: "모토야스 케이지",
    age: "4-6세 추천",
    description: "산타 할아버지가 만든 특별한 코끼리 버스를 타고 친구들을 만나러 떠나요!",
    coverColor: "bg-pink-100",
    accentColor: "bg-red-500",
    hoverColor: "hover:bg-red-600"
  };

  if (isReading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-stone-100 p-4 transition-all duration-500 font-sans">
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-4xl w-full text-center">
          <h2 className="text-2xl font-bold mb-8 text-gray-700">이야기가 시작됩니다...</h2>
          <div className="aspect-video bg-blue-50 rounded-2xl flex items-center justify-center border-4 border-dashed border-blue-200 mb-8">
            <p className="text-blue-400 font-medium text-lg">첫 번째 페이지 로딩 중 🐘🚌</p>
          </div>
          <button 
            onClick={() => setIsReading(false)}
            className="px-8 py-3 bg-gray-200 rounded-full font-bold text-gray-600 hover:bg-gray-300 transition-colors"
          >
            돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F7FF] flex items-center justify-center p-6 sm:p-12 font-sans">
      {/* 상단 뒤로가기 버튼 */}
      <button className="absolute top-8 left-8 p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all text-gray-500 active:scale-90">
        <IconChevronLeft />
      </button>

      <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-700">
        
        {/* 왼쪽: 책 표지 영역 */}
        <div className={`flex-1 ${bookData.coverColor} p-12 flex items-center justify-center relative group`}>
          <div className="relative w-full aspect-[3/4] bg-white rounded-lg shadow-2xl transform transition-transform group-hover:rotate-1 duration-500 overflow-hidden border-8 border-white">
            <div className="absolute inset-0 bg-red-50 flex flex-col items-center justify-between p-6 text-center border-4 border-red-100 rounded-sm">
                <div className="w-full h-1 bg-red-200 mt-4"></div>
                <div className="flex flex-col items-center">
                  <div className="text-6xl mb-4">🐘</div>
                  <h2 className="text-2xl font-black text-red-600 leading-tight">
                    크리스마스에는<br/>코끼리 버스
                  </h2>
                </div>
                <div className="text-xs text-red-400 font-bold uppercase tracking-widest">Santa's Factory</div>
            </div>
            
            <button className="absolute bottom-4 right-4 p-2 bg-black/10 rounded-full text-white/80 hover:bg-black/20 transition-colors">
              <IconVolume2 size={20} />
            </button>
          </div>
        </div>

        {/* 오른쪽: 정보 및 액션 영역 */}
        <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
          <div className="space-y-2 mb-8">
            <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-bold tracking-tight">
              {bookData.age}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight">
              {bookData.title}
            </h1>
            <p className="text-lg text-gray-400 font-medium">
              {bookData.author} 글 · 그림
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl mb-10 border border-gray-100">
            <p className="text-gray-600 leading-relaxed text-lg">
              {bookData.description}
            </p>
          </div>

          {/* 버튼 그룹 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => setIsReading(true)}
              className={`flex items-center justify-center gap-3 py-5 px-8 ${bookData.accentColor} ${bookData.hoverColor} text-white rounded-[24px] text-xl font-black shadow-lg shadow-red-200 transition-all active:scale-95`}
            >
              <IconPlay fill="white" />
              처음부터 읽기
            </button>
            
            <button className="flex items-center justify-center gap-3 py-5 px-8 bg-blue-500 hover:bg-blue-600 text-white rounded-[24px] text-xl font-black shadow-lg shadow-blue-200 transition-all active:scale-95">
              <IconBookmark />
              이어 읽기
            </button>
          </div>

          {/* 하단 부가 정보 아이콘 */}
          <div className="mt-10 flex gap-6 text-gray-400">
            <div className="flex items-center gap-2 cursor-help hover:text-gray-600 transition-colors">
              <IconInfo size={18} />
              <span className="text-sm font-bold">독후활동 포함</span>
            </div>
            <div className="flex items-center gap-2 cursor-help hover:text-gray-600 transition-colors">
              <IconVolume2 size={18} />
              <span className="text-sm font-bold">오디오 북 지원</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;