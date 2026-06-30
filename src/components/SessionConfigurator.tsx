import React, { useState, useEffect } from "react";
import { SessionConfig, RoleType, PersonalityType, DifficultyType } from "../types";
import { User, Users, GraduationCap, ShieldAlert, Sparkles, HelpCircle, Shuffle } from "lucide-react";

interface SessionConfiguratorProps {
  onStartTraining: (config: SessionConfig) => void;
}

const parentNames = [
  "Cô Mai (Phụ huynh bé Quân)",
  "Chú Hoàng (Phụ huynh bé Linh)",
  "Chị Dung (Phụ huynh bé Nam)",
  "Anh Tuấn (Phụ huynh bé Minh)",
  "Cô Hương (Phụ huynh bé Trang)",
];

const studentNames = [
  "Bạn Đức Anh (Học sinh chuyên Tin)",
  "Bạn Khánh Huyền (Học sinh lớp 12)",
  "Bạn Gia Bảo (Học sinh THPT FPT)",
  "Bạn Phương Thảo (Học sinh ban D)",
  "Bạn Tấn Phát (Học sinh ban A)",
];

export default function SessionConfigurator({ onStartTraining }: SessionConfiguratorProps) {
  const [role, setRole] = useState<RoleType>("phu_huynh");
  const [personality, setPersonality] = useState<PersonalityType>("khó tính");
  const [difficulty, setDifficulty] = useState<DifficultyType>("khó");
  const [sessionLength, setSessionLength] = useState<number>(5);
  const [inquirerName, setInquirerName] = useState("");

  const randomizeName = (currentRole: RoleType) => {
    const names = currentRole === "phu_huynh" ? parentNames : studentNames;
    const randomName = names[Math.floor(Math.random() * names.length)];
    setInquirerName(randomName);
  };

  useEffect(() => {
    randomizeName(role);
  }, [role]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartTraining({
      role,
      personality,
      difficulty,
      sessionLength,
      inquirerName: inquirerName.trim() || (role === "phu_huynh" ? "Phụ huynh giấu tên" : "Học sinh giấu tên"),
    });
  };

  const personalitiesData = [
    {
      id: "khó tính" as PersonalityType,
      label: "Khó tính",
      color: "border-amber-400 bg-amber-50/50 text-amber-800",
      icon: "🤨",
      desc: "Hỏi cực kỳ chi tiết, liên tục so sánh, hoài nghi và đòi hỏi bằng chứng chính xác.",
    },
    {
      id: "cáu gắt" as PersonalityType,
      label: "Cáu gắt / Nóng nảy",
      color: "border-red-400 bg-red-50/50 text-red-800",
      icon: "😡",
      desc: "Dễ bực mình, phàn nàn học phí đắt đỏ hoặc quy trình phức tạp. Dùng từ ngữ sắc bén.",
    },
    {
      id: "rụt rè" as PersonalityType,
      label: "Rụt rè / Nhút nhát",
      color: "border-indigo-400 bg-indigo-50/50 text-indigo-800",
      icon: "🥺",
      desc: "Nói ngập ngừng, hỏi những câu rụt rè, cần sự hướng dẫn và động viên nhẹ nhàng.",
    },
    {
      id: "tò mò" as PersonalityType,
      label: "Tò mò / Hào hứng",
      color: "border-emerald-400 bg-emerald-50/50 text-emerald-800",
      icon: "🧐",
      desc: "Hỏi han sâu về mọi phương diện, thân thiện và mong muốn nhận được nhiều giải đáp.",
    },
    {
      id: "kiêu kỳ" as PersonalityType,
      label: "Đòi hỏi / Kiêu kỳ",
      color: "border-purple-400 bg-purple-50/50 text-purple-800",
      icon: "💅",
      desc: "Đòi hỏi các đặc quyền đặc biệt cho con em mình, có yêu cầu rất cao về chất lượng trường.",
    },
  ];

  return (
    <div className="bg-natural-card border border-natural-border rounded-2xl overflow-hidden shadow-sm p-5 space-y-6" id="session-configurator">
      <div>
        <h2 className="text-base font-bold text-natural-sage flex items-center gap-2 font-serif italic">
          <Sparkles className="w-5 h-5 text-natural-sage" />
          Cấu Hình Phiên Huấn Luyện
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-natural-sand font-bold">Tùy biến nhân vật đóng vai và độ khó câu hỏi của AI</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Step 1: Role Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-natural-text block uppercase tracking-wider font-serif italic">
            1. Chọn vai người hỏi
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("phu_huynh")}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition ${
                role === "phu_huynh"
                  ? "border-natural-sage bg-natural-lightpeach/25 text-natural-sage shadow-sm"
                  : "border-natural-border hover:bg-natural-bg/50 text-natural-sand"
              }`}
            >
              <div className={`p-2 rounded-lg ${role === "phu_huynh" ? "bg-natural-sage text-white" : "bg-natural-bg text-natural-sand"}`}>
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold block">Phụ Huynh</span>
                <span className="text-[10px] opacity-80">Quan tâm học phí, việc làm, cam kết</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole("hoc_sinh")}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition ${
                role === "hoc_sinh"
                  ? "border-natural-sage bg-natural-lightpeach/25 text-natural-sage shadow-sm"
                  : "border-natural-border hover:bg-natural-bg/50 text-natural-sand"
              }`}
            >
              <div className={`p-2 rounded-lg ${role === "hoc_sinh" ? "bg-natural-sage text-white" : "bg-natural-bg text-natural-sand"}`}>
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold block">Học Sinh</span>
                <span className="text-[10px] opacity-80">Quan tâm đời sống, học bổng, ngành học</span>
              </div>
            </button>
          </div>
        </div>

        {/* Name input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-natural-text block uppercase tracking-wider font-serif italic">
              Tên nhân vật đóng vai
            </label>
            <button
              type="button"
              onClick={() => randomizeName(role)}
              className="text-[10px] text-natural-peach hover:text-natural-peach/90 font-bold flex items-center gap-0.5"
            >
              <Shuffle className="w-3 h-3" />
              Đổi tên ngẫu nhiên
            </button>
          </div>
          <input
            type="text"
            value={inquirerName}
            onChange={(e) => setInquirerName(e.target.value)}
            className="w-full text-xs px-3 py-2.5 bg-white border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage font-medium text-natural-text"
            placeholder="Nhập tên phụ huynh hoặc học sinh..."
          />
        </div>

        {/* Step 2: Personality Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-natural-text block uppercase tracking-wider font-serif italic">
            2. Chọn tính cách người hỏi
          </label>
          <div className="space-y-2">
            {personalitiesData.map((p) => {
              const isSelected = personality === p.id;
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setPersonality(p.id)}
                  className={`w-full flex items-start gap-3 p-2.5 rounded-xl border text-left transition ${
                    isSelected
                      ? `border-natural-sage bg-natural-lightpeach/20 shadow-sm`
                      : "border-natural-border hover:bg-natural-bg/50"
                  }`}
                >
                  <div className="text-2xl mt-0.5">{p.icon}</div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-natural-text block">{p.label}</span>
                    <span className="text-[10px] text-natural-sand block leading-normal">{p.desc}</span>
                  </div>
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-natural-sage mt-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Difficulty & Turn counts */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="text-xs font-bold text-natural-text block uppercase tracking-wider font-serif italic">
              3. Mức độ khó
            </label>
            <div className="flex bg-natural-bg border border-natural-border p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setDifficulty("dễ")}
                className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg transition ${
                  difficulty === "dễ" ? "bg-natural-sage text-white shadow-sm" : "text-natural-sand hover:text-natural-text"
                }`}
              >
                Dễ
              </button>
              <button
                type="button"
                onClick={() => setDifficulty("khó")}
                className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-lg transition ${
                  difficulty === "khó" ? "bg-natural-sage text-white shadow-sm" : "text-natural-sand hover:text-natural-text"
                }`}
              >
                Khó
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-natural-text block uppercase tracking-wider font-serif italic">
              4. Số lượt đối thoại
            </label>
            <select
              value={sessionLength}
              onChange={(e) => setSessionLength(Number(e.target.value))}
              className="w-full text-xs p-2 border border-natural-border rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage font-semibold text-natural-text"
            >
              <option value={3}>3 Câu hỏi (Nhanh)</option>
              <option value={5}>5 Câu hỏi (Tiêu chuẩn)</option>
              <option value={7}>7 Câu hỏi (Chuyên sâu)</option>
              <option value={10}>10 Câu hỏi (Thử thách)</option>
            </select>
          </div>
        </div>

        {/* Start Button */}
        <button
          type="submit"
          className="w-full py-3.5 mt-2 bg-natural-sage hover:bg-natural-sage/95 text-white text-sm font-serif italic font-bold rounded-xl transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 animate-pulse text-natural-lightpeach" />
          Bắt Đầu Huấn Luyện Ngay
        </button>
      </form>

      <div className="p-3.5 bg-natural-lightpeach/15 border border-natural-border rounded-xl flex items-start gap-2.5 text-[10px] text-natural-sand">
        <ShieldAlert className="w-4 h-4 text-natural-peach mt-0.5 flex-shrink-0" />
        <div className="leading-relaxed">
          <strong className="text-natural-text font-serif italic block mb-0.5">Mẹo huấn luyện:</strong> Hãy trả lời đầy đủ, chi tiết và có dẫn chứng số liệu rõ ràng trong tài liệu nền. Giao tiếp với thái độ nhã nhặn, thấu hiểu để đạt điểm "Thuyết phục" và "Thái độ" cao nhất.
        </div>
      </div>
    </div>
  );
}
