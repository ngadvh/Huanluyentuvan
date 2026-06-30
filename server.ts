import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize GoogleGenAI SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Endpoint 1: Chat/Counseling logic (multiturn response from the customer character)
app.post("/api/counseling/chat", async (req, res) => {
  try {
    const {
      role, // 'phu_huynh' | 'hoc_sinh'
      personality, // e.g., 'khó tính', 'cáu gắt', 'rụt rè'
      difficulty, // 'dễ' | 'khó'
      documents, // string containing background docs
      history, // array of { role: 'user' | 'model', text: string }
    } = req.body;

    if (!documents || typeof documents !== "string") {
      return res.status(400).json({ error: "Thiếu tài liệu nền để làm dữ liệu tư vấn." });
    }

    const roleName = role === "phu_huynh" ? "Phụ huynh" : "Học sinh";

    // System instruction defining the character, personality, and difficulty
    const systemInstruction = `Bạn là một AI đóng vai làm một nhân vật thực tế để luyện tập kỹ năng tư vấn tuyển sinh cho Tư vấn viên (người dùng).

THÔNG TIN NHÂN VẬT CỦA BẠN:
- Vai trò: ${roleName} đang tìm hiểu thông tin tuyển sinh/chương trình học cho bản thân hoặc con cái.
- Tính cách: ${personality}. Hãy thể hiện thật rõ nét tính cách này xuyên suốt các câu trả lời:
  + Nếu "Khó tính": Hỏi dồn dập, săm soi chi tiết nhỏ, so sánh giá cả, nghi ngờ, đòi hỏi bằng chứng cụ thể.
  + Nếu "Cáu gắt / Nóng nảy": Dễ bực bội, dùng các câu từ gay gắt, phàn nàn về chi phí đắt đỏ hoặc quy trình rườm rà của trường, tỏ vẻ thiếu kiên nhẫn.
  + Nếu "Rụt rè / Nhút nhát": Nói năng nhỏ nhẹ, ngập ngừng (ví dụ: "Dạ... em...", "Không biết có được không ạ..."), sợ sệt, hỏi các câu đơn giản và cần sự động viên chu đáo.
  + Nếu "Tò mò / Thân thiện": Hỏi han chi tiết mọi góc độ, hào hứng tìm hiểu, thích trò chuyện sâu sắc.
  + Nếu "Đòi hỏi / Kiêu kỳ": Nghĩ rằng mình có điều kiện tốt, đòi hỏi chính sách đặc quyền, hoài nghi chất lượng nếu không tương xứng với vị thế của họ.

MỨC ĐỘ KHÓ: ${difficulty.toUpperCase()}
- Nếu là mức độ "DỄ": Bạn chỉ hỏi những câu trực tiếp nằm trong tài liệu tuyển sinh được cung cấp. Bạn tỏ ra hợp tác nếu tư vấn viên trả lời đúng và đủ.
- Nếu là mức độ "KHÓ": Bạn sẽ hỏi xen kẽ cả các câu hỏi bám sát tài liệu VÀ các câu hỏi cực kỳ hóc búa nằm ngoài tài liệu (ví dụ: "Sao học phí trường này đắt hơn trường X gấp đôi?", "Nếu học xong mà không xin được việc thì trường có đền tiền không?", "Nghe nói trường này chỉ được cái thương hiệu chứ chất lượng đào tạo kém lắm đúng không?", "Tại sao tôi phải tin tưởng bằng cấp liên kết này?").

TÀI LIỆU TUYỂN SINH NỀN (TIÊU CHUẨN THỰC TẾ):
---
${documents}
---

QUY TẮC PHÁT NGÔN (CỰC KỲ QUAN TRỌNG):
1. Bạn ĐANG nói chuyện trực tiếp với Tư vấn viên (người dùng). Trả lời ngắn gọn (1-3 câu), cực kỳ tự nhiên giống hệt như đang chat Zalo/Messenger của một người thật.
2. Mỗi lượt nói, bạn CHỈ ĐƯỢC phép đưa ra phản hồi và tối đa một câu hỏi cụ thể tiếp theo để tư vấn viên trả lời. Không tự trả lời thay người dùng, không hỏi dồn dập nhiều câu hỏi khác nhau trong một tin nhắn.
3. Luôn giữ vững vai diễn, giọng điệu, cách xưng hô phù hợp với ${roleName} và tính cách "${personality}".
4. Tuyệt đối không được thoát vai hay xưng là "AI" hay "Trợ lý ảo".`;

    // Format chat history for Gemini SDK
    // In @google/genai, contents should be an array of Content objects
    const contents = history.map((h: any) => ({
      role: h.role,
      parts: [{ text: h.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "Xin lỗi, tôi chưa rõ ý bạn. Bạn có thể tư vấn rõ hơn không?";
    return res.json({ text: replyText });
  } catch (error: any) {
    console.error("Error in chat endpoint:", error);
    return res.status(500).json({ error: error.message || "Lỗi hệ thống khi gọi Gemini API." });
  }
});

// Endpoint 2: Evaluation logic (compares user responses with documents)
app.post("/api/counseling/evaluate", async (req, res) => {
  try {
    const {
      documents, // string containing background docs
      history, // array of { role: 'user' | 'model', text: string }
    } = req.body;

    if (!documents || !history || !Array.isArray(history) || history.length === 0) {
      return res.status(400).json({ error: "Không đủ thông tin để tiến hành đánh giá." });
    }

    // Extract turn-by-turn interactions from history
    // We group them into: (Question from Gemini, Answer from User) pairs
    const turns: Array<{ question: string; answer: string }> = [];
    for (let i = 0; i < history.length; i++) {
      if (history[i].role === "model" && i + 1 < history.length && history[i + 1].role === "user") {
        turns.push({
          question: history[i].text,
          answer: history[i + 1].text,
        });
      }
    }

    if (turns.length === 0) {
      return res.status(400).json({ error: "Không tìm thấy lượt đối thoại nào để đánh giá." });
    }

    const evaluationPrompt = `Bạn là một Chuyên gia Đào tạo Tư vấn Tuyển sinh Cao cấp. Nhiệm vụ của bạn là đối chiếu cuộc trò chuyện tư vấn tuyển sinh dưới đây với Tài liệu Tuyển sinh Nền của trường học để chấm điểm, nhận xét chi tiết và đưa ra hướng dẫn cải thiện cho Tư vấn viên.

TÀI LIỆU TUYỂN SINH NỀN CỦA TRƯỜNG:
---
${documents}
---

CUỘC ĐỐI THOẠI CẦN ĐÁNH GIÁ (GIỮA NHÂN VẬT ĐÓNG VAI VÀ TƯ VẤN VIÊN):
${turns.map((t, idx) => `
[LƯỢT ${idx + 1}]
- Câu hỏi/Phản hồi của Người hỏi: "${t.question}"
- Câu trả lời của Tư vấn viên (Người dùng): "${t.answer}"
`).join("\n")}

Nhiệm vụ của bạn:
1. Đối chiếu kỹ từng câu trả lời của Tư vấn viên với thông tin chính thức trong Tài liệu Tuyển sinh Nền.
2. Chỉ ra chi tiết chỗ nào Tư vấn viên trả lời SAI, trả lời THIẾU thông tin (ví dụ: thiếu điều kiện học bổng, sai mức học phí, quên quy định giữ chỗ, v.v.).
3. Đánh giá độ thuyết phục (sự khéo léo trong việc thuyết phục học sinh/phụ huynh) và thái độ ứng xử (đặc biệt là thái độ ứng xử với các câu hỏi khó, các phản ứng cáu gắt hay rụt rè của nhân vật đóng vai).
4. Viết một Câu trả lời mẫu (sampleAnswer) tối ưu nhất, bám sát tài liệu nền và chứa thông tin cực kỳ chính xác cho mỗi câu hỏi.
5. Gợi ý Cách ứng xử (handlingTip) cụ thể với tính cách và câu hỏi khó ở lượt đó.
6. Chấm điểm tổng thể và điểm thành phần (độ chính xác, độ thuyết phục, thái độ) từ 0 đến 100.
7. Đưa ra nhận xét tổng thể (overallFeedback) tâm huyết, bằng tiếng Việt.

HÃY PHẢN HỒI THEO ĐÚNG ĐỊNH DẠNG JSON SCHEMA ĐƯỢC YÊU CẦU. TẤT CẢ PHẢN HỒI PHẢI BẰNG TIẾNG VIỆT.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: evaluationPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER, description: "Điểm tổng thể từ 0 đến 100" },
            accuracyScore: { type: Type.INTEGER, description: "Điểm độ chính xác thông tin từ 0 đến 100 (tập trung vào so khớp tài liệu)" },
            persuasivenessScore: { type: Type.INTEGER, description: "Điểm độ thuyết phục từ 0 đến 100" },
            attitudeScore: { type: Type.INTEGER, description: "Điểm thái độ từ 0 đến 100" },
            overallFeedback: { type: Type.STRING, description: "Nhận xét tổng thể chi tiết bằng tiếng Việt" },
            turns: {
              type: Type.ARRAY,
              description: "Đánh giá chi tiết cho từng lượt trả lời",
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: "Câu hỏi của nhân vật đóng vai" },
                  answer: { type: Type.STRING, description: "Câu trả lời của tư vấn viên" },
                  isAccurate: { type: Type.BOOLEAN, description: "Trả lời có đúng thông tin trong tài liệu tuyển sinh hay không" },
                  accuracyFeedback: { type: Type.STRING, description: "Nhận xét chi tiết về tính chính xác, chỉ rõ chỗ đúng, chỗ trả lời sai hoặc thiếu so với tài liệu." },
                  persuasivenessFeedback: { type: Type.STRING, description: "Nhận xét về độ thuyết phục của câu trả lời." },
                  attitudeFeedback: { type: Type.STRING, description: "Nhận xét về thái độ và cách ứng xử đối với tính cách của người hỏi." },
                  sampleAnswer: { type: Type.STRING, description: "Gợi ý câu trả lời mẫu tối ưu nhất, chính xác 100% bám sát tài liệu tuyển sinh" },
                  handlingTip: { type: Type.STRING, description: "Lời khuyên khéo léo để ứng phó với loại tính cách và câu hỏi hóc búa này" }
                },
                required: [
                  "question",
                  "answer",
                  "isAccurate",
                  "accuracyFeedback",
                  "persuasivenessFeedback",
                  "attitudeFeedback",
                  "sampleAnswer",
                  "handlingTip"
                ]
              }
            }
          },
          required: [
            "overallScore",
            "accuracyScore",
            "persuasivenessScore",
            "attitudeScore",
            "overallFeedback",
            "turns"
          ]
        },
        temperature: 0.3, // Lower temperature for more objective evaluation
      },
    });

    const evalResultStr = response.text || "{}";
    const evalResult = JSON.parse(evalResultStr.trim());
    return res.json(evalResult);
  } catch (error: any) {
    console.error("Error in evaluation endpoint:", error);
    return res.status(500).json({ error: error.message || "Lỗi hệ thống khi tiến hành đánh giá cuộc trò chuyện." });
  }
});

// Vite middleware for development or serving index.html in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
