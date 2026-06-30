import React, { useState } from "react";
import { EvaluationResult, TurnEvaluation } from "../types";
import { Award, CheckCircle2, XCircle, ChevronDown, ChevronUp, RefreshCw, Star, Info, MessageCircle, AlertTriangle, Lightbulb } from "lucide-react";

interface EvaluationDashboardProps {
  result: EvaluationResult;
  onRestart: () => void;
  inquirerName: string;
}

export default function EvaluationDashboard({ result, onRestart, inquirerName }: EvaluationDashboardProps) {
  const [expandedTurnIdx, setExpandedTurnIdx] = useState<number | null>(0);

  const toggleTurn = (idx: number) => {
    if (expandedTurnIdx === idx) {
      setExpandedTurnIdx(null);
    } else {
      setExpandedTurnIdx(idx);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-natural-sage border-natural-sage bg-natural-lightpeach/20";
    if (score >= 65) return "text-[#D4A373] border-[#D4A373] bg-natural-lightpeach/10";
    return "text-rose-600 border-rose-500 bg-rose-50";
  };

  const getScoreProgressColor = (score: number) => {
    if (score >= 85) return "bg-natural-sage";
    if (score >= 65) return "bg-natural-gold";
    return "bg-rose-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return "Xuất sắc (A+)";
    if (score >= 80) return "Tốt (A)";
    if (score >= 65) return "Khá (B)";
    if (score >= 50) return "Trung bình (C)";
    return "Yếu (D) - Cần luyện tập thêm";
  };

  return (
    <div className="bg-natural-card border border-natural-border rounded-2xl overflow-hidden shadow-sm p-4 md:p-6 space-y-6" id="evaluation-dashboard">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-natural-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-natural-lightpeach/30 text-natural-sage rounded-lg">
              <Award className="w-5 h-5" />
            </span>
            <h2 className="text-base md:text-lg font-bold text-natural-sage font-serif italic">Bảng Đánh Giá Kết Quả Tư Vấn</h2>
          </div>
          <p className="text-xs text-natural-sand mt-1">
            Đối tác mô phỏng: <strong className="text-natural-text font-serif italic font-bold">{inquirerName}</strong> • Đánh giá tự động bởi Trí tuệ nhân tạo Gemini
          </p>
        </div>
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 bg-natural-sage hover:bg-natural-sage/90 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition duration-150 shadow cursor-pointer w-full md:w-auto justify-center"
        >
          <RefreshCw className="w-4 h-4" />
          Luyện tập phiên mới
        </button>
      </div>

      {/* Main Score overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Big Overall Score circular gauge */}
        <div className="md:col-span-1 bg-white border border-natural-border p-5 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
          <span className="text-[10px] font-bold text-natural-sand uppercase tracking-wider block mb-3">Điểm số tổng thể</span>
          <div className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center ${getScoreColor(result.overallScore)}`}>
            <span className="text-3xl font-mono font-bold leading-none">{result.overallScore}</span>
            <span className="text-[10px] text-natural-sand mt-1">/100</span>
          </div>
          <span className="text-xs font-bold text-natural-text mt-3 block">{getScoreLabel(result.overallScore)}</span>
        </div>

        {/* Detailed Criteria Progress Bars */}
        <div className="md:col-span-3 bg-white border border-natural-border p-5 rounded-2xl flex flex-col justify-center space-y-4 shadow-sm">
          <span className="text-[10px] font-bold text-natural-sand uppercase tracking-wider block mb-1">Điểm thành phần chi tiết</span>

          {/* 1. Accuracy Score */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-natural-text flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-natural-sage" />
                Độ chính xác thông tin (so với tài liệu nền)
              </span>
              <span className="font-mono font-bold text-natural-text">{result.accuracyScore}/100</span>
            </div>
            <div className="w-full bg-natural-bg h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getScoreProgressColor(result.accuracyScore)}`}
                style={{ width: `${result.accuracyScore}%` }}
              ></div>
            </div>
          </div>

          {/* 2. Persuasiveness Score */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-natural-text flex items-center gap-1">
                <Star className="w-4 h-4 text-natural-peach" />
                Độ thuyết phục & Khéo léo khi giải thích
              </span>
              <span className="font-mono font-bold text-natural-text">{result.persuasivenessScore}/100</span>
            </div>
            <div className="w-full bg-natural-bg h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getScoreProgressColor(result.persuasivenessScore)}`}
                style={{ width: `${result.persuasivenessScore}%` }}
              ></div>
            </div>
          </div>

          {/* 3. Attitude Score */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-natural-text flex items-center gap-1">
                <MessageCircle className="w-4 h-4 text-natural-sage" />
                Thái độ ứng xử (đáp ứng tính cách người hỏi)
              </span>
              <span className="font-mono font-bold text-natural-text">{result.attitudeScore}/100</span>
            </div>
            <div className="w-full bg-natural-bg h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getScoreProgressColor(result.attitudeScore)}`}
                style={{ width: `${result.attitudeScore}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* General Feedback text box */}
      <div className="bg-natural-lightpeach/15 border border-natural-border p-4 rounded-2xl space-y-2">
        <h4 className="text-xs font-bold text-natural-text flex items-center gap-1 font-serif italic">
          <Info className="w-4 h-4 text-natural-sage" />
          Nhận xét khái quát từ chuyên gia AI
        </h4>
        <p className="text-xs text-natural-text leading-relaxed whitespace-pre-line">
          {result.overallFeedback}
        </p>
      </div>

      {/* Turn-by-Turn detailed breakdown */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-natural-sand uppercase tracking-wider">
          Phân tích chi tiết từng lượt đối thoại
        </h3>

        <div className="space-y-3">
          {result.turns.map((turn, idx) => {
            const isExpanded = expandedTurnIdx === idx;
            return (
              <div
                key={idx}
                className="bg-[#FDFCFB] border border-natural-border rounded-xl overflow-hidden shadow-sm transition duration-150"
              >
                {/* Accordion Trigger Header */}
                <div
                  onClick={() => toggleTurn(idx)}
                  className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-natural-bg/50 transition"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-natural-bg border border-natural-border/40 rounded text-natural-sage">
                      Lượt {idx + 1}
                    </span>
                    <p className="text-xs font-semibold text-natural-text truncate pr-4 flex-1">
                      {turn.question}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      turn.isAccurate
                        ? "bg-natural-lightpeach/20 text-natural-sage border-natural-sage/20"
                        : "bg-rose-50 text-rose-700 border-rose-150"
                    }`}>
                      {turn.isAccurate ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-natural-sage" /> Thừa nhận dữ liệu
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-500" /> Sai/Thiếu dữ liệu
                        </>
                      )}
                    </span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-natural-sand" /> : <ChevronDown className="w-4 h-4 text-natural-sand" />}
                  </div>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="p-4 border-t border-natural-border bg-natural-bg/30 space-y-4 text-xs leading-relaxed">
                    {/* Chat Bubble Re-visualization */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="bg-[#FDFCFB] p-3 rounded-lg border border-natural-border">
                        <span className="text-[10px] font-bold text-natural-sand uppercase tracking-wide block mb-1">
                          Câu hỏi của {inquirerName}
                        </span>
                        <p className="text-natural-text italic">"{turn.question}"</p>
                      </div>

                      <div className="bg-[#FDFCFB] p-3 rounded-lg border border-natural-border">
                        <span className="text-[10px] font-bold text-natural-sand uppercase tracking-wide block mb-1">
                          Câu trả lời của bạn
                        </span>
                        <p className="text-natural-text font-semibold">"{turn.answer}"</p>
                      </div>
                    </div>

                    {/* Detailed evaluation categories */}
                    <div className="space-y-3 mt-3">
                      {/* 1. Accuracy Feedback */}
                      <div className={`p-3 rounded-lg border ${turn.isAccurate ? "bg-natural-lightpeach/10 border-natural-peach/25" : "bg-rose-50/30 border-rose-100"}`}>
                        <span className="font-bold text-natural-text block mb-1 flex items-center gap-1.5">
                          {turn.isAccurate ? (
                            <CheckCircle2 className="w-4 h-4 text-natural-sage" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-rose-500" />
                          )}
                          Độ chính xác thông tin tuyển sinh
                        </span>
                        <p className="text-natural-sand font-medium font-sans">{turn.accuracyFeedback}</p>
                      </div>

                      {/* 2. Persuasiveness Feedback */}
                      <div className="p-3 rounded-lg border border-natural-border bg-white">
                        <span className="font-bold text-natural-text block mb-1 flex items-center gap-1.5 font-serif italic">
                          <Star className="w-4 h-4 text-natural-peach" />
                          Độ thuyết phục & Khéo léo
                        </span>
                        <p className="text-natural-sand font-medium font-sans">{turn.persuasivenessFeedback}</p>
                      </div>

                      {/* 3. Attitude & Psychology Feedback */}
                      <div className="p-3 rounded-lg border border-natural-border bg-white">
                        <span className="font-bold text-natural-text block mb-1 flex items-center gap-1.5 font-serif italic">
                          <MessageCircle className="w-4 h-4 text-natural-sage" />
                          Thái độ & Cách ứng xử tâm lý
                        </span>
                        <p className="text-natural-sand font-medium font-sans">{turn.attitudeFeedback}</p>
                      </div>
                    </div>

                    {/* Solutions and sample response */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-natural-lightpeach/25 p-3 rounded-lg border border-natural-peach/20">
                      <div className="space-y-1">
                        <span className="font-bold text-natural-text flex items-center gap-1 text-[11px] font-serif italic">
                          <Lightbulb className="w-4 h-4 text-natural-peach" />
                          CÂU TRẢ LỜI MẪU TỐI ƯU
                        </span>
                        <p className="text-natural-text bg-[#FDFCFB] p-2.5 rounded border border-natural-border leading-normal font-medium select-all">
                          {turn.sampleAnswer}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-bold text-natural-text flex items-center gap-1 text-[11px] font-serif italic">
                          <Info className="w-4 h-4 text-natural-sage" />
                          BÍ QUYẾT XỬ LÝ TÂM LÝ
                        </span>
                        <p className="text-natural-text bg-[#FDFCFB] p-2.5 rounded border border-natural-border leading-normal">
                          {turn.handlingTip}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
