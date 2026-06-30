import React, { useState, useEffect, useRef } from "react";
import { ChatMessage, SessionConfig, DocumentProfile } from "../types";
import { Send, LogOut, MessageSquare, Bot, User, Brain, AlertCircle, FileText, ArrowRight } from "lucide-react";

interface ActiveChatProps {
  config: SessionConfig;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isGenerating: boolean;
  onEndAndEvaluate: () => void;
  activeDocument: DocumentProfile;
}

export default function ActiveChat({
  config,
  messages,
  onSendMessage,
  isGenerating,
  onEndAndEvaluate,
  activeDocument,
}: ActiveChatProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  // Get question count asked by model
  const modelMessages = messages.filter((m) => m.role === "model");
  const questionCount = modelMessages.length;
  const isLastQuestion = questionCount >= config.sessionLength;

  const getPersonalityEmoji = (p: string) => {
    switch (p) {
      case "khó tính":
        return "🤨";
      case "cáu gắt":
        return "😡";
      case "rụt rè":
        return "🥺";
      case "tò mò":
        return "🧐";
      case "kiêu kỳ":
        return "💅";
      default:
        return "👤";
    }
  };

  const getPersonalityBadgeColor = (p: string) => {
    switch (p) {
      case "khó tính":
        return "bg-natural-peach/15 text-natural-peach border-natural-peach/30";
      case "cáu gắt":
        return "bg-rose-50 text-rose-800 border-rose-200";
      case "rụt rè":
        return "bg-natural-bg text-natural-sand border-natural-border";
      case "tò mò":
        return "bg-natural-lightpeach text-natural-peach border-natural-peach/30";
      case "kiêu kỳ":
        return "bg-natural-peach/10 text-natural-peach border-natural-peach/20";
      default:
        return "bg-natural-bg text-natural-sand border-natural-border";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full bg-natural-bg rounded-2xl overflow-hidden" id="active-chat">
      {/* Left 2 cols: Chat screen */}
      <div className="lg:col-span-2 flex flex-col h-[650px] bg-natural-card border border-natural-border rounded-2xl overflow-hidden shadow-sm">
        {/* Chat Header */}
        <div className="px-4 py-3 bg-[#FDFCFB]/80 backdrop-blur-md border-b border-natural-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl p-1.5 bg-white rounded-xl border border-natural-border shadow-sm">
              {getPersonalityEmoji(config.personality)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-serif font-bold italic text-natural-text">{config.inquirerName}</span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getPersonalityBadgeColor(config.personality)}`}>
                  {config.personality.toUpperCase()}
                </span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                  config.difficulty === "khó" ? "bg-rose-50 text-rose-700 border-rose-150" : "bg-natural-lightpeach text-natural-peach border-natural-peach/20"
                }`}>
                  {config.difficulty === "khó" ? "KHÓ" : "DỄ"}
                </span>
              </div>
              <p className="text-[10px] text-natural-sand mt-0.5 flex items-center gap-1">
                <Brain className="w-3 h-3 text-natural-sage" />
                Tiến trình: Lượt {questionCount}/{config.sessionLength} • Hệ thống mô phỏng thông minh
              </p>
            </div>
          </div>

          <button
            onClick={onEndAndEvaluate}
            className="flex items-center gap-1.5 text-[10px] font-bold bg-natural-peach text-white hover:bg-natural-peach/90 px-3.5 py-1.5 rounded-xl transition duration-150 cursor-pointer shadow-sm shadow-natural-peach/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            Nộp bài & Đánh giá
          </button>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[radial-gradient(#E0DCD4_1px,transparent_1px)] [background-size:20px_20px]">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-natural-sand">
              <div className="p-3 bg-natural-lightpeach/20 text-natural-sage rounded-full mb-3 animate-bounce">
                <MessageSquare className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold">Đang kết nối phòng tư vấn...</p>
            </div>
          ) : (
            messages.map((msg) => {
              const isModel = msg.role === "model";
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isModel ? "mr-auto" : "ml-auto flex-row-reverse"}`}>
                  <div className={`p-2 rounded-xl mt-1 h-8 w-8 flex items-center justify-center text-white ${
                    isModel ? "bg-natural-peach shadow-sm text-base" : "bg-natural-sage shadow-sm text-base"
                  }`}>
                    {isModel ? "👩" : "🎓"}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-natural-sand font-medium px-1">
                      <span>{isModel ? config.inquirerName : "Tư vấn viên (Bạn)"}</span>
                      <span>•</span>
                      <span>{msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                    </div>
                    <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isModel
                        ? "bg-white border border-natural-border text-natural-text shadow-sm rounded-tl-none"
                        : "bg-natural-sage text-white shadow-sm rounded-tr-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {isGenerating && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="p-2 rounded-xl mt-1 h-8 w-8 flex items-center justify-center text-white bg-natural-peach shadow-sm text-base">
                👩
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-natural-sand font-medium px-1">
                  {config.inquirerName} đang nhập...
                </span>
                <div className="p-3.5 rounded-2xl bg-white border border-natural-border shadow-sm rounded-tl-none flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-natural-sand rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-natural-sand rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-natural-sand rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-3 bg-white border-t border-natural-border">
          {isLastQuestion && !isGenerating ? (
            <div className="bg-natural-lightpeach/25 border border-natural-peach/30 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 animate-pulse">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-natural-peach flex-shrink-0" />
                <div className="text-xs text-natural-text">
                  <strong className="text-natural-text font-serif italic block">Đã hoàn thành số câu hỏi đề ra!</strong>
                  <span className="text-natural-sand font-medium">Vui lòng bấm nút bên dưới để nhận bảng phân tích, đánh giá từ chuyên gia AI.</span>
                </div>
              </div>
              <button
                onClick={onEndAndEvaluate}
                className="w-full sm:w-auto flex items-center justify-center gap-1 bg-natural-sage hover:bg-natural-sage/90 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md transition duration-150 cursor-pointer whitespace-nowrap"
              >
                Nhận Bảng Đánh Giá
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isGenerating}
                placeholder={isGenerating ? "Vui lòng đợi người hỏi nhắn xong..." : "Nhập câu trả lời tư vấn chu đáo của bạn..."}
                className="flex-1 text-xs px-4 py-3 border border-natural-border rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage bg-natural-bg focus:bg-white text-natural-text transition disabled:bg-natural-bg disabled:cursor-not-allowed"
                style={{ minHeight: "44px" }}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isGenerating}
                className="bg-natural-sage hover:bg-natural-sage/90 disabled:bg-natural-border text-white px-4 rounded-xl transition duration-150 flex items-center justify-center shadow-sm hover:shadow cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right 1 col: Live reference document */}
      <div className="h-[650px] bg-natural-card border border-natural-border rounded-2xl overflow-hidden flex flex-col shadow-sm">
        <div className="p-4 bg-[#FDFCFB]/80 border-b border-natural-border flex items-center gap-2">
          <FileText className="w-4 h-4 text-natural-sage" />
          <span className="text-xs font-bold text-natural-text font-serif italic">Cẩm nang tra cứu nhanh</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FDFCFB]/30">
          <div className="bg-natural-lightpeach/20 border border-natural-peach/25 rounded-lg p-2.5">
            <h4 className="text-[11px] font-bold text-natural-text font-serif italic line-clamp-1">{activeDocument.title}</h4>
            <p className="text-[10px] text-natural-sand mt-0.5">Sử dụng tài liệu này để tra cứu học bổng, ưu đãi, quy định nhằm cung cấp thông tin chuẩn xác nhất.</p>
          </div>
          <div className="text-[11px] leading-relaxed text-natural-text whitespace-pre-line font-sans border border-natural-border p-2.5 rounded-lg bg-[#FDFCFB] select-text">
            {activeDocument.content}
          </div>
        </div>
        <div className="p-3.5 bg-natural-bg border-t border-natural-border text-[10px] text-natural-sand text-center font-semibold">
          Dữ liệu đối chiếu chuẩn xác từ trường
        </div>
      </div>
    </div>
  );
}
