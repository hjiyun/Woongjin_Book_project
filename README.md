# Woongjin Book Project

> 1-6세 유아용 AI 기반 인터랙티브 독서 웹 프로토타입: "꿈꾸는 책방"

웅진씽크빅 AI 서비스 기획자 서포터즈 7기 7팀에서 기획·개발한 프로젝트입니다.
바쁜 부모와 호기심 넘치는 아이를 연결하는 AI 기반 독서 플랫폼으로,
부모 목소리로 동화를 읽어주거나 아이가 캐릭터와 대화하며 자신만의 이야기를 만들 수 있습니다.

## Features

- **부모 목소리로 읽어주는 동화** — ElevenLabs Voice Cloning 기반
- **책 속 캐릭터와 대화하며 읽는 동화** — GPT-4o-mini STT 대화형 독서
- **직접 만드는 동화** — Multi-modal Input(이미지·텍스트) 기반 동화 생성

## Tech Stack

- Frontend: React (Vite)
- Backend: Node.js, Express
- AI: OpenAI GPT-4o-mini, ElevenLabs Voice Cloning
- Prototyping: Claude + Figma

## Project Structure

```text
Woongjin_Book_project/
├─ client/              # React + Vite frontend
│  ├─ public/           # Images and static assets
│  ├─ src/              # React source code
│  ├─ package.json
│  └─ vite.config.js
├─ book_image/          # Book image resources
├─ interatactive/       # Interactive book resources
├─ voice/               # Runtime voice uploads and local API key file
├─ server.js            # Express API server
├─ package.json         # Server dependencies
├─ package-lock.json
└─ .gitignore
```

## Setup

Install server dependencies:

```bash
npm install
```

Install client dependencies:

```bash
cd client
npm install
```

## Run

Start the API server from the project root:

```bash
npm start
```

Start the frontend from `client/`:

```bash
npm run dev
```

## Environment

For ElevenLabs voice features, create `voice/.env` locally:

```text
VITE_ELEVENLABS_API_KEY=your_api_key_here
```

Do not commit `.env` files to GitHub.

## Team

웅진씽크빅 AI 서비스 기획자 서포터즈 7기 · 7팀 (2025.12 – 2026.01)

- 김도희, 김지우, 홍지윤
- Mentor: 최여운