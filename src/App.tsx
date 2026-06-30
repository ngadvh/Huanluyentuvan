import React, { useState, useCallback } from "react";
import { DocumentProfile, SessionConfig, ChatMessage, EvaluationResult } from "./types";
import { defaultDocuments } from "./defaultDocs";
import DocumentManager from "./components/DocumentManager";
import SessionConfigurator from "./components/SessionConfigurator";
import ActiveChat from "./components/ActiveChat";
import EvaluationDashboard from "./components/EvaluationDashboard";
import { Sparkles, MessageCircle, AlertCircle, HelpCircle, BookOpen, Settings } from "lucide-react";

export default function App() {
  // Document state
  const [documents, setDocuments] = useState<DocumentProfile[]>(defaultDocuments);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(defaultDocuments[0]?.id || null);

  // Session state
  const [sessionState, setSessionState] = useState<"setup" | "chatting" | "evaluating">("setup");
  const [sessionConfig, setSessionConfig] = useState<SessionConfig | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);

  // Errors / feedback
  const [apiError, setApiError] = useState<string | null>(null);

  const activeDoc = documents.find((doc) => doc.id === selectedDocId) || documents[0];

  // Document Management handlers
  const handleAddDocument = useCallback((doc: DocumentProfile) => {
    setDocuments((prev) => [...prev, doc]);
  }, []);

  const handleUpdateDocument = useCallback((updatedDoc: DocumentProfile) => {
    setDocuments((prev) => prev.map((doc) => (doc.id === updatedDoc.id ? updatedDoc : doc)));
  }, []);

  const handleDeleteDocument = useCallback((id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    setDocuments((prev) => {
      if (prev.length > 0) {
        setSelectedDocId(prev[0].id);
      } else {
        setSelectedDocId(null);
      }
      return prev;
    });
  }, []);

  // AI Chat handler
  const startTrainingSession = async (config: SessionConfig) => {
    if (!activeDoc) {
      setApiError("Vui lòng đảm bảo bạn có ít nhất một tài liệu nền hoạt động trước khi huấn luyện.");
      return;
    }

    setSessionConfig(config);
    setSessionState("chatting");
    setMessages([]);
    setEvaluationResult(null);
    setApiError(null);
    setIsGenerating(true);

    try {
      // Prompt AI to initiate the first greeting/question based on the selected personality and role
      const initialHistory: Array<{ role: "user" | "model"; text: string }> = [];

      const response = await fetch("/api/counseling/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: config.role,
          personality: config.personality,
          difficulty: config.difficulty,
          documents: activeDoc.content,
          history: [
            {
              role: "user",
              text: `[BẮT ĐẦU PHIÊN CHAT] Xin chào, tôi là Tư vấn viên tuyển sinh của trường. Tôi rất vui lòng được hỗ trợ bạn giải đáp các thắc mắc về tuyển sinh, học bổng và quy chế. Hãy bắt đầu câu hỏi đầu tiên của bạn đi ạ.`,
            },
          ],
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Không thể khởi động phòng chat.");
      }

      const initialMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "model",
        text: data.text,
        timestamp: new Date(),
      };

      setMessages([initialMessage]);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Đã xảy ra sự cố khi kết nối với máy chủ AI.");
      setSessionState("setup");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendMessage = async (userText: string) => {
    if (!sessionConfig || !activeDoc || isGenerating) return;

    setApiError(null);

    // 1. Add user reply locally
    const userMessage: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: "user",
      text: userText,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsGenerating(true);

    try {
      // Prepare history to send to server
      const chatHistory = updatedMessages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      // 2. Fetch model's next response
      const response = await fetch("/api/counseling/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: sessionConfig.role,
          personality: sessionConfig.personality,
          difficulty: sessionConfig.difficulty,
          documents: activeDoc.content,
          history: chatHistory,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gặp sự cố khi gửi tin nhắn.");
      }

      const modelMessage: ChatMessage = {
        id: `msg-model-${Date.now()}`,
        role: "model",
        text: data.text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Lỗi khi nhận câu hỏi mô phỏng tiếp theo.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEndAndEvaluate = async () => {
    if (!activeDoc || messages.length === 0) return;

    setSessionState("evaluating");
    setIsGenerating(true);
    setApiError(null);

    try {
      const chatHistory = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const response = await fetch("/api/counseling/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documents: activeDoc.content,
          history: chatHistory,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Quá trình đánh giá bằng Gemini gặp sự cố.");
      }

      setEvaluationResult(data);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Không thể nhận bảng đánh giá chi tiết từ AI.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRestart = () => {
    setSessionState("setup");
    setSessionConfig(null);
    setMessages([]);
    setEvaluationResult(null);
    setApiError(null);
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text flex flex-col font-sans" id="app-root">
      {/* Top Professional Header */}
      <header className="bg-natural-card text-natural-text px-4 py-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between border-b border-natural-border shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-natural-sage text-white rounded-full shadow-inner flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base md:text-xl font-serif italic font-bold text-natural-sage tracking-wide">AI Admission Coach</h1>
            <p className="text-[10px] uppercase tracking-widest text-natural-sand font-bold">
              AI Simulation Trainer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-2.5 md:mt-0">
          <div className="hidden lg:flex items-center gap-2 text-xs text-natural-text bg-natural-bg px-3.5 py-1.5 rounded-xl border border-natural-border">
            <BookOpen className="w-4 h-4 text-natural-sage" />
            <span>Tài liệu: <strong className="text-natural-sage">{activeDoc?.title || "Chưa chọn"}</strong></span>
          </div>
          <span className="text-[10px] bg-natural-peach/15 text-natural-peach border border-natural-peach/30 px-2.5 py-1 rounded-full font-mono uppercase tracking-widest font-bold">
            V1.2.0 • LIVE
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full flex flex-col justify-start">
        {apiError && (
          <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl flex items-start gap-3 shadow-sm animate-shake">
            <AlertCircle className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs">
              <strong className="block font-bold">Lỗi kết nối hoặc xử lý dữ liệu:</strong>
              <p className="mt-0.5">{apiError}</p>
            </div>
          </div>
        )}

        {/* 3 Main states of the app */}
        {sessionState === "setup" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Panel - Document Management */}
            <div className="lg:col-span-5 h-[650px]">
              <DocumentManager
                documents={documents}
                onAddDocument={handleAddDocument}
                onUpdateDocument={handleUpdateDocument}
                onDeleteDocument={handleDeleteDocument}
                selectedDocId={selectedDocId}
                onSelectDoc={setSelectedDocId}
              />
            </div>

            {/* Right Panel - Configuration & Intro */}
            <div className="lg:col-span-7 space-y-6">
              {/* Introduction Banner */}
              <div className="bg-natural-sage text-white p-6 rounded-2xl relative overflow-hidden shadow-md">
                <div className="absolute top-0 right-0 w-36 h-36 bg-white rounded-full opacity-5 filter blur-xl transform translate-x-10 -translate-y-10" />
                <h3 className="text-sm font-bold flex items-center gap-2 font-serif italic text-natural-lightpeach">
                  <MessageCircle className="w-4 h-4 text-natural-lightpeach" />
                  Hướng dẫn luyện tập tư vấn tuyển sinh
                </h3>
                <div className="mt-3 text-xs leading-relaxed text-slate-100 space-y-2.5">
                  <p>
                    1. <strong className="text-natural-lightpeach">Cấu hình tài liệu tuyển sinh:</strong> Xem danh sách tài liệu bên trái. Bạn có thể sử dụng biểu mẫu quyết định học bổng của <span className="text-natural-lightpeach font-semibold">Greenwich Vietnam 2025</span> có sẵn hoặc tự tải lên/dán tài liệu của trường bạn muốn.
                  </p>
                  <p>
                    2. <strong className="text-natural-lightpeach">Chọn hồ sơ khách hàng:</strong> Cấu hình vai trò phụ huynh/học sinh, tính cách (khó tính, cáu gắt, rụt rè...) và chọn mức độ khó. AI sẽ đóng vai chính xác nhân vật đó.
                  </p>
                  <p>
                    3. <strong className="text-natural-lightpeach">Đóng vai tư vấn:</strong> Trả lời các câu hỏi mà AI đưa ra. AI sẽ hỏi xen lẫn các thông tin chính thức trong tài liệu và các câu hỏi khó, hóc búa ngoài thực tế.
                  </p>
                  <p>
                    4. <strong className="text-natural-lightpeach">Nhận báo cáo:</strong> Sau khi hoàn thành, hệ thống sẽ đối chiếu với tài liệu gốc và cho bạn biết điểm chính xác, thái độ, gợi ý câu trả lời mẫu xuất sắc nhất.
                  </p>
                </div>
              </div>

              {/* Config Form */}
              <SessionConfigurator onStartTraining={startTrainingSession} />
            </div>
          </div>
        )}

        {sessionState === "chatting" && sessionConfig && (
          <div className="w-full">
            <ActiveChat
              config={sessionConfig}
              messages={messages}
              onSendMessage={handleSendMessage}
              isGenerating={isGenerating}
              onEndAndEvaluate={handleEndAndEvaluate}
              activeDocument={activeDoc}
            />
          </div>
        )}

        {sessionState === "evaluating" && (
          <div className="w-full">
            {isGenerating && !evaluationResult ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center bg-natural-card border border-natural-border rounded-3xl p-8 shadow-sm">
                <div className="w-16 h-16 border-4 border-natural-border border-t-natural-sage rounded-full animate-spin mb-4"></div>
                <h3 className="text-base font-bold text-natural-sage font-serif italic">Gemini đang chấm điểm cuộc hội thoại...</h3>
                <p className="text-xs text-natural-sand mt-1.5 max-w-sm">
                  Chuyên gia AI đang phân tích từng câu trả lời của bạn, đối chiếu chéo với tài liệu gốc để phát hiện điểm thiếu sót, biên soạn câu trả lời mẫu và bí quyết ứng xử tâm lý. Vui lòng đợi trong giây lát...
                </p>
              </div>
            ) : (
              evaluationResult && (
                <EvaluationDashboard
                  result={evaluationResult}
                  onRestart={handleRestart}
                  inquirerName={sessionConfig?.inquirerName || "Người hỏi"}
                />
              )
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-natural-card text-natural-sand text-[10px] md:text-xs text-center py-5 border-t border-natural-border mt-12">
        <p>© 2026 AI Admission Coach. Phát triển bởi Google AI Studio Build.</p>
        <p className="mt-1 text-natural-sand/80 font-serif italic">Sử dụng mô hình ngôn ngữ lớn thế hệ mới Google Gemini 3.5 Flash</p>
      </footer>
    </div>
  );
}
