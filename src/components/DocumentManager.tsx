import React, { useState, useRef } from "react";
import { DocumentProfile } from "../types";
import { FileText, Plus, Trash2, Edit2, Upload, AlertCircle, FileUp, Check } from "lucide-react";

interface DocumentManagerProps {
  documents: DocumentProfile[];
  onAddDocument: (doc: DocumentProfile) => void;
  onUpdateDocument: (doc: DocumentProfile) => void;
  onDeleteDocument: (id: string) => void;
  selectedDocId: string | null;
  onSelectDoc: (id: string) => void;
}

export default function DocumentManager({
  documents,
  onAddDocument,
  onUpdateDocument,
  onDeleteDocument,
  selectedDocId,
  onSelectDoc,
}: DocumentManagerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const selectedDoc = documents.find((doc) => doc.id === selectedDocId);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setContent("");
    setEditId(null);
    setError(null);
    setSuccess(null);
  };

  const handleCreateNew = () => {
    resetForm();
    setIsCreating(true);
    setIsEditing(false);
  };

  const handleEdit = (doc: DocumentProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    setTitle(doc.title);
    setDescription(doc.description);
    setContent(doc.content);
    setEditId(doc.id);
    setIsEditing(true);
    setIsCreating(false);
    setError(null);
    setSuccess(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Vui lòng điền đầy đủ tiêu đề và nội dung tài liệu.");
      return;
    }

    if (isEditing && editId) {
      onUpdateDocument({
        id: editId,
        title: title.trim(),
        description: description.trim() || "Tài liệu tự tải lên",
        content: content.trim(),
      });
      setSuccess("Cập nhật tài liệu thành công!");
    } else {
      const newDoc: DocumentProfile = {
        id: `doc-${Date.now()}`,
        title: title.trim(),
        description: description.trim() || "Tài liệu tự tải lên",
        content: content.trim(),
      };
      onAddDocument(newDoc);
      onSelectDoc(newDoc.id);
      setSuccess("Thêm tài liệu mới thành công!");
    }

    setTimeout(() => {
      setIsEditing(false);
      setIsCreating(false);
      resetForm();
    }, 800);
  };

  // Drag and drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileRead(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileRead(e.target.files[0]);
    }
  };

  const handleFileRead = (file: File) => {
    const isTextFile =
      file.name.endsWith(".txt") ||
      file.name.endsWith(".md") ||
      file.name.endsWith(".json") ||
      file.type === "text/plain";

    if (!isTextFile) {
      setError("Hệ thống hiện tại hỗ trợ các tệp văn bản dạng .txt, .md, hoặc .json");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === "string") {
        setTitle(file.name.replace(/\.[^/.]+$/, "")); // Strip extension for title
        setDescription(`Tài liệu được tải lên từ tệp: ${file.name}`);
        setContent(text);
        setSuccess(`Tải tệp ${file.name} lên thành công!`);
        setError(null);
      } else {
        setError("Không thể đọc nội dung tệp.");
      }
    };
    reader.onerror = () => {
      setError("Lỗi xảy ra trong quá trình đọc tệp.");
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col h-full bg-natural-card border border-natural-border rounded-2xl overflow-hidden shadow-sm" id="document-manager">
      <div className="p-4 bg-[#FDFCFB]/80 backdrop-blur-md border-b border-natural-border flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-natural-sage font-serif italic flex items-center gap-2">
            <FileText className="w-5 h-5 text-natural-sage" />
            Tài Liệu Tuyển Sinh
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-natural-sand font-bold">Dữ liệu nền đối chiếu thông tin</p>
        </div>
        <button
          onClick={handleCreateNew}
          className="flex items-center gap-1 bg-natural-sage hover:bg-natural-sage/90 text-white text-xs font-semibold py-2 px-3 rounded-xl transition duration-200 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Thêm tài liệu
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FDFCFB]/40">
        {isCreating || isEditing ? (
          <form onSubmit={handleSave} className="bg-natural-card p-4 rounded-xl border border-natural-border space-y-4 shadow-sm">
            <div className="flex justify-between items-center pb-2 border-b border-natural-border">
              <h3 className="font-serif italic font-bold text-natural-sage text-sm">
                {isEditing ? "Chỉnh Sửa Tài Liệu" : "Thêm Tài Liệu Mới"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setIsCreating(false);
                  resetForm();
                }}
                className="text-xs text-natural-sand hover:text-natural-sage font-semibold"
              >
                Hủy bỏ
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 text-rose-800 p-2.5 rounded-lg text-xs">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2 bg-natural-lightpeach/20 border border-natural-peach/30 text-natural-peach p-2.5 rounded-lg text-xs">
                <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {/* Drag & Drop zone (Only when creating new) */}
            {!isEditing && (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition ${
                  dragActive
                    ? "border-natural-sage bg-natural-lightpeach/20 text-natural-sage"
                    : "border-natural-border hover:border-natural-sage hover:bg-natural-bg/50 text-natural-sand"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInputChange}
                  className="hidden"
                  accept=".txt,.md,.json"
                />
                <FileUp className="w-8 h-8 mx-auto mb-2 text-natural-sand" />
                <p className="text-xs font-semibold">Kéo tệp hoặc click vào đây để tải lên</p>
                <p className="text-[10px] text-natural-sand/70 mt-1">Hỗ trợ tệp văn bản .txt, .md, .json</p>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium text-natural-text block">Tiêu đề tài liệu</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: Chính sách học bổng, Biểu phí học phí..."
                className="w-full text-xs px-3 py-2 bg-white border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-natural-text block">Mô tả ngắn</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tóm tắt ngắn nội dung tài liệu..."
                className="w-full text-xs px-3 py-2 bg-white border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-natural-text block">Nội dung chi tiết (Dán văn bản tuyển sinh tại đây)</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Nhập nội dung tuyển sinh chính xác (Học phí, chính sách ưu đãi, giải đáp câu hỏi thường gặp...)"
                rows={10}
                className="w-full text-xs px-3 py-2 bg-white border border-natural-border rounded-lg focus:outline-none focus:ring-1 focus:ring-natural-sage focus:border-natural-sage font-sans leading-relaxed"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-natural-sage hover:bg-natural-sage/90 text-white text-xs font-semibold rounded-lg transition duration-150 shadow"
            >
              {isEditing ? "Cập Nhật Tài Liệu" : "Lưu Tài Liệu Mới"}
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            {documents.length === 0 ? (
              <div className="text-center py-10 text-natural-sand border border-natural-border rounded-xl bg-natural-card p-4">
                <FileText className="w-12 h-12 mx-auto text-natural-sand mb-2" />
                <p className="text-sm font-semibold">Chưa có tài liệu nền nào</p>
                <p className="text-xs text-natural-sand/70 mt-1">Hãy tải tệp lên hoặc thêm văn bản tuyển sinh để làm dữ liệu huấn luyện.</p>
              </div>
            ) : (
              documents.map((doc) => {
                const isSelected = doc.id === selectedDocId;
                return (
                  <div
                    key={doc.id}
                    onClick={() => onSelectDoc(doc.id)}
                    className={`p-3.5 rounded-xl border transition duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "border-natural-sage bg-natural-lightpeach/25 shadow-sm"
                        : "border-natural-border bg-natural-card hover:border-natural-sand hover:bg-natural-bg/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-2.5">
                        <div className={`p-2 rounded-lg mt-0.5 ${isSelected ? "bg-natural-sage text-white" : "bg-natural-bg text-natural-sand"}`}>
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-natural-text line-clamp-1">{doc.title}</h4>
                          <p className="text-[10px] text-natural-sand line-clamp-2">{doc.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <button
                          onClick={(e) => handleEdit(doc, e)}
                          title="Chỉnh sửa tài liệu"
                          className="p-1 rounded text-natural-sand hover:text-natural-sage hover:bg-white border border-transparent hover:border-natural-border"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {documents.length > 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("Bạn có chắc chắn muốn xóa tài liệu này?")) {
                                onDeleteDocument(doc.id);
                              }
                            }}
                            title="Xóa tài liệu"
                            className="p-1 rounded text-natural-sand hover:text-rose-600 hover:bg-white border border-transparent hover:border-natural-border"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[10px] text-natural-sand border-t border-natural-border/50 pt-2">
                      <span className="font-mono bg-natural-bg border border-natural-border/30 px-1.5 py-0.5 rounded text-[9px]">
                        {(doc.content.length / 1000).toFixed(1)}k ký tự
                      </span>
                      <span className="font-serif italic font-semibold text-natural-sage">Học bổng & Tuyển sinh</span>
                    </div>
                  </div>
                );
              })
            )}

            {/* Document preview panel if selected */}
            {selectedDoc && (
              <div className="bg-natural-card p-4 rounded-xl border border-natural-border shadow-sm mt-4">
                <h3 className="text-[10px] font-bold text-natural-sand mb-2 border-b border-natural-border pb-1.5 uppercase tracking-wider">
                  Nội dung tài liệu đang kích hoạt
                </h3>
                <div className="max-h-60 overflow-y-auto text-[11px] leading-relaxed text-natural-text whitespace-pre-line bg-natural-bg p-2.5 rounded-lg border border-natural-border">
                  {selectedDoc.content}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
