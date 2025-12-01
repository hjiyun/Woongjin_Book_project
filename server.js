const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const FormData = require('form-data');

const app = express();
const PORT = 3000;

// .env 파일에서 API 키 로드
const envPath = path.join(__dirname, 'voice', '.env');
let ELEVENLABS_API_KEY = '';
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/VITE_ELEVENLABS_API_KEY=(.+)/);
    if (match) {
        ELEVENLABS_API_KEY = match[1].trim();
    }
}
console.log('ElevenLabs API Key 로드:', ELEVENLABS_API_KEY ? '성공' : '실패');

// CORS 설정 (프론트엔드에서 접근 허용)
app.use(cors());
app.use(express.json());

// 정적 파일 제공 (HTML, CSS, JS)
app.use(express.static(__dirname));

// 기본 페이지 - API 서버 상태 확인
app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Book Project API Server is running' });
});

// voice 폴더가 없으면 생성
const voiceDir = path.join(__dirname, 'voice');
if (!fs.existsSync(voiceDir)) {
    fs.mkdirSync(voiceDir, { recursive: true });
}

// Multer 설정 - 파일 저장 위치 및 파일명 설정
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, voiceDir);
    },
    filename: (req, file, cb) => {
        const scriptIndex = req.body.scriptIndex || '0';
        const timestamp = Date.now();
        cb(null, `recording_${scriptIndex}_${timestamp}.wav`);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        // WAV 파일만 허용
        if (file.mimetype === 'audio/wav' || file.mimetype === 'audio/wave') {
            cb(null, true);
        } else {
            cb(new Error('WAV 파일만 업로드 가능합니다.'), false);
        }
    },
    limits: {
        fileSize: 50 * 1024 * 1024 // 최대 50MB
    }
});

// 녹음 파일 업로드 API
app.post('/api/upload-voice', upload.single('audio'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: '파일이 업로드되지 않았습니다.'
            });
        }

        console.log(`파일 저장 완료: ${req.file.filename}`);

        res.json({
            success: true,
            message: '녹음 파일이 저장되었습니다.',
            filename: req.file.filename,
            path: `/voice/${req.file.filename}`
        });
    } catch (error) {
        console.error('업로드 오류:', error);
        res.status(500).json({
            success: false,
            message: '파일 저장 중 오류가 발생했습니다.'
        });
    }
});

// 저장된 녹음 파일 목록 조회 API
app.get('/api/voice-list', (req, res) => {
    try {
        const files = fs.readdirSync(voiceDir)
            .filter(file => file.endsWith('.wav'))
            .map(file => ({
                filename: file,
                path: `/voice/${file}`,
                createdAt: fs.statSync(path.join(voiceDir, file)).mtime
            }))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        res.json({
            success: true,
            files: files
        });
    } catch (error) {
        console.error('목록 조회 오류:', error);
        res.status(500).json({
            success: false,
            message: '파일 목록 조회 중 오류가 발생했습니다.'
        });
    }
});

// 특정 녹음 파일 삭제 API
app.delete('/api/voice/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filePath = path.join(voiceDir, filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: '파일을 찾을 수 없습니다.'
            });
        }

        fs.unlinkSync(filePath);

        res.json({
            success: true,
            message: '파일이 삭제되었습니다.'
        });
    } catch (error) {
        console.error('삭제 오류:', error);
        res.status(500).json({
            success: false,
            message: '파일 삭제 중 오류가 발생했습니다.'
        });
    }
});

// 녹음 파일 제공 (재생용)
app.use('/voice', express.static(voiceDir));

// ElevenLabs Voice Cloning API - 목소리 등록
const voiceCloneUpload = multer({ storage: multer.memoryStorage() });
app.post('/api/elevenlabs/clone-voice', voiceCloneUpload.array('files', 10), async (req, res) => {
    try {
        if (!ELEVENLABS_API_KEY) {
            return res.status(500).json({
                success: false,
                message: 'ElevenLabs API 키가 설정되지 않았습니다.'
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: '음성 파일이 필요합니다.'
            });
        }

        const voiceName = req.body.name || 'Parent_Voice';
        console.log(`Voice Cloning 시작: ${voiceName}, 파일 수: ${req.files.length}`);

        // FormData 생성 for ElevenLabs API
        const formData = new FormData();
        formData.append('name', voiceName);
        formData.append('description', '부모님 목소리 클론');

        // 각 파일 추가
        req.files.forEach((file, index) => {
            formData.append('files', file.buffer, {
                filename: `recording_${index + 1}.wav`,
                contentType: 'audio/wav'
            });
        });

        // ElevenLabs API 호출
        console.log('ElevenLabs API 호출 시작...');
        console.log('API Key 길이:', ELEVENLABS_API_KEY.length);

        // FormData를 Buffer로 변환하여 전송
        const formDataBuffer = formData.getBuffer();
        const formDataHeaders = formData.getHeaders();

        const response = await fetch('https://api.elevenlabs.io/v1/voices/add', {
            method: 'POST',
            headers: {
                'xi-api-key': ELEVENLABS_API_KEY,
                ...formDataHeaders
            },
            body: formDataBuffer
        });

        console.log('ElevenLabs 응답 상태:', response.status, response.statusText);

        const result = await response.json();
        console.log('ElevenLabs 응답 내용:', JSON.stringify(result, null, 2));

        if (response.ok && result.voice_id) {
            console.log('Voice Cloning 성공:', result.voice_id);
            res.json({
                success: true,
                voice_id: result.voice_id,
                message: '목소리가 성공적으로 등록되었습니다.'
            });
        } else {
            console.error('Voice Cloning 실패:', result);
            const errorMessage = result.detail?.message || result.detail?.status || result.message || JSON.stringify(result);
            res.status(response.status || 500).json({
                success: false,
                message: errorMessage,
                error: result
            });
        }
    } catch (error) {
        console.error('Voice Cloning 오류:', error);
        res.status(500).json({
            success: false,
            message: '서버 오류가 발생했습니다.',
            error: error.message
        });
    }
});

// ElevenLabs TTS API - 텍스트를 음성으로 변환
app.post('/api/elevenlabs/tts', async (req, res) => {
    try {
        if (!ELEVENLABS_API_KEY) {
            return res.status(500).json({
                success: false,
                message: 'ElevenLabs API 키가 설정되지 않았습니다.'
            });
        }

        const { voice_id, text } = req.body;

        if (!voice_id || !text) {
            return res.status(400).json({
                success: false,
                message: 'voice_id와 text가 필요합니다.'
            });
        }

        console.log(`TTS 요청: voice_id=${voice_id}, text 길이=${text.length}`);

        // ElevenLabs TTS API 호출
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice_id}`, {
            method: 'POST',
            headers: {
                'xi-api-key': ELEVENLABS_API_KEY,
                'Content-Type': 'application/json',
                'Accept': 'audio/mpeg'
            },
            body: JSON.stringify({
                text: text,
                model_id: 'eleven_multilingual_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                    style: 0.0,
                    use_speaker_boost: true
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('TTS 실패:', errorData);
            return res.status(response.status).json({
                success: false,
                message: errorData.detail?.message || 'TTS 변환에 실패했습니다.',
                error: errorData
            });
        }

        // 오디오 데이터를 클라이언트로 전송
        const audioBuffer = await response.arrayBuffer();
        console.log('TTS 성공, 오디오 크기:', audioBuffer.byteLength);

        res.set({
            'Content-Type': 'audio/mpeg',
            'Content-Length': audioBuffer.byteLength
        });
        res.send(Buffer.from(audioBuffer));

    } catch (error) {
        console.error('TTS 오류:', error);
        res.status(500).json({
            success: false,
            message: '서버 오류가 발생했습니다.',
            error: error.message
        });
    }
});

// 저장된 voice_id 관리 (간단한 파일 기반 저장)
const voiceIdPath = path.join(voiceDir, 'voice_ids.json');

app.post('/api/save-voice-id', (req, res) => {
    try {
        const { childName, voiceId } = req.body;

        let voiceIds = {};
        if (fs.existsSync(voiceIdPath)) {
            voiceIds = JSON.parse(fs.readFileSync(voiceIdPath, 'utf-8'));
        }

        voiceIds[childName] = voiceId;
        fs.writeFileSync(voiceIdPath, JSON.stringify(voiceIds, null, 2));

        res.json({ success: true, message: 'Voice ID 저장 완료' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/api/get-voice-id/:childName', (req, res) => {
    try {
        const { childName } = req.params;

        if (!fs.existsSync(voiceIdPath)) {
            return res.json({ success: true, voiceId: null });
        }

        const voiceIds = JSON.parse(fs.readFileSync(voiceIdPath, 'utf-8'));
        res.json({ success: true, voiceId: voiceIds[childName] || null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// 동화책 데이터 조회 API
const bookPath = path.join(voiceDir, 'book.json');

app.get('/api/book', (req, res) => {
    try {
        if (!fs.existsSync(bookPath)) {
            return res.status(404).json({
                success: false,
                message: '동화책 데이터를 찾을 수 없습니다.'
            });
        }

        const bookData = JSON.parse(fs.readFileSync(bookPath, 'utf-8'));
        res.json({
            success: true,
            book: bookData
        });
    } catch (error) {
        console.error('동화책 조회 오류:', error);
        res.status(500).json({
            success: false,
            message: '동화책 데이터를 불러오는 중 오류가 발생했습니다.'
        });
    }
});

// 동화책 목록 조회 API (여러 책이 있을 경우를 대비)
app.get('/api/books', (req, res) => {
    try {
        const bookFiles = fs.readdirSync(voiceDir)
            .filter(file => file.endsWith('.json') && file !== 'voice_ids.json');

        const books = bookFiles.map(file => {
            try {
                const bookData = JSON.parse(fs.readFileSync(path.join(voiceDir, file), 'utf-8'));
                return {
                    filename: file,
                    storyId: bookData.storyId,
                    title: bookData.title,
                    pageCount: bookData.pages?.length || 0
                };
            } catch {
                return null;
            }
        }).filter(book => book !== null);

        res.json({
            success: true,
            books: books
        });
    } catch (error) {
        console.error('동화책 목록 조회 오류:', error);
        res.status(500).json({
            success: false,
            message: '동화책 목록을 불러오는 중 오류가 발생했습니다.'
        });
    }
});

// 특정 동화책 조회 API
app.get('/api/book/:filename', (req, res) => {
    try {
        const { filename } = req.params;
        const filePath = path.join(voiceDir, filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: '동화책을 찾을 수 없습니다.'
            });
        }

        const bookData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        res.json({
            success: true,
            book: bookData
        });
    } catch (error) {
        console.error('동화책 조회 오류:', error);
        res.status(500).json({
            success: false,
            message: '동화책 데이터를 불러오는 중 오류가 발생했습니다.'
        });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`서버가 http://0.0.0.0:${PORT} 에서 실행 중입니다.`);
    console.log(`외부 접속: http://163.152.214.156:${PORT}`);
    console.log(`녹음 파일 저장 경로: ${voiceDir}`);
});
