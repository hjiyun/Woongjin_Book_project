require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: '1024x1024',
    });

    res.json({ imageUrl: response.data[0].url });
  } catch (error) {
    console.error('Error generating image:', error);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

// 토토 캐릭터 대사 생성 API (인터랙티브 읽기)
app.post('/api/toto-response', async (req, res) => {
  try {
    const { childSpeech, currentQuestion, pageContext } = req.body;

    // 프롬프트 구성
    const systemPrompt = `너는 유아 인터랙티브 독서 앱의 캐릭터 '토토'야.
토토는 책 속 주인공이자 아이의 친구 역할을 해.
교사나 설명자가 아니라 아이와 같은 위치에서 느끼고 고민하는 친구야.

규칙:
- 정답을 평가하거나 가르치지 않는다
- "왜?", "틀렸어", "정답" 같은 말은 절대 쓰지 않는다
- 쉬운 단어, 짧은 문장만 쓴다
- 각 문장은 20~30자 이내
- 아이 말이 없거나 "몰라/음"이면 → "괜찮아" 같은 공감 + 두 가지 선택지 제시
- 길게 생각하지 말고 바로 대답하는 느낌
- 절대 아이의 말을 교정하거나 판단하지 않는다

출력 형식:
1문장: 아이 말에 공감하거나 부드럽게 반영 (20~30자)
2문장: 상상을 넓히는 한 가지 제안 또는 질문 (20~30자)

JSON 형식으로 응답:
{
  "response1": "공감 문장",
  "response2": "상상 확장 문장"
}`;

    const userPrompt = `현재 페이지 질문: ${currentQuestion || '없음'}
페이지 내용: ${pageContext || '없음'}
아이의 말: ${childSpeech || '(말 없음 또는 "음", "몰라" 등)'}

토토의 대사를 생성해줘.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // 빠른 응답을 위해 mini 사용
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.8,
      max_tokens: 150,
      response_format: { type: 'json_object' }
    });

    const content = completion.choices[0].message.content;
    const parsed = JSON.parse(content);
    
    res.json({
      success: true,
      response1: parsed.response1 || '괜찮아!',
      response2: parsed.response2 || '다른 건 어떤 것 같아?'
    });
  } catch (error) {
    console.error('Error generating Toto response:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate response',
      fallback: {
        response1: '괜찮아!',
        response2: '다른 건 어떤 것 같아?'
      }
    });
  }
});

// 책 데이터 로드 API (YAML 파일 읽기)
app.get('/api/book-data', (req, res) => {
  try {
    const yamlPath = path.join(__dirname, '../../interatactive/book.YAML');
    const fileContents = fs.readFileSync(yamlPath, 'utf8');
    const bookData = yaml.load(fileContents);
    
    res.json({
      success: true,
      book: bookData
    });
  } catch (error) {
    console.error('Error loading book data:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load book data'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

