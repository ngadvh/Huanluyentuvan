export interface DocumentProfile {
  id: string;
  title: string;
  content: string;
  description: string;
}

export const defaultDocuments: DocumentProfile[] = [
  {
    id: "greenwich-2025-scholarship",
    title: "Chính sách Học bổng & Ưu đãi học phí Greenwich Vietnam 2025",
    description: "Quyết định số 977/QĐ-ĐHFPT ngày 09/09/2024 ban hành điều kiện xét học bổng GRE Talent, Passport, Compass và các ưu đãi nhập học.",
    content: `CHƯƠNG TRÌNH HỌC BỔNG VÀ ƯU ĐÃI HỌC PHÍ DÀNH CHO SINH VIÊN NHẬP HỌC TẠI GREENWICH VIETNAM NĂM 2025
(Trường Đại học FPT)

I. CHƯƠNG TRÌNH, ĐỐI TƯỢNG VÀ ĐIỀU KIỆN ÁP DỤNG

1. Đối tượng và điều kiện chung:
- Học sinh tốt nghiệp THPT năm 2025 trở về trước, hoàn thành thủ tục xét tuyển (nộp hồ sơ và các loại phí theo quy định) thỏa mãn các điều kiện tương ứng.
- Không áp dụng cho sinh viên Greenwich đã thôi học sau đó nhập học trở lại.

2. Các loại Học bổng và Ưu đãi cụ thể:

2.1 HỌC BỔNG GRE TALENT (Mức 30%, 50%, 70%, 100% học phí chuyên ngành)
- Điều kiện xét tuyển (đạt tối thiểu 1 trong các điều kiện sau để tham gia phỏng vấn):
  + Điều kiện 1: Có ít nhất 06 (sáu) môn học có điểm trung bình môn cả năm lớp 11 hoặc học kỳ 1 lớp 12 hoặc cả năm lớp 12 đạt từ 9,0 điểm trở lên.
  + Điều kiện 2: Đạt giải khuyến khích trở lên trong các kỳ thi học sinh giỏi cấp quốc gia, quốc tế hoặc giải ba trở lên cấp Tỉnh/Thành phố trực thuộc trung ương đối với các môn: Toán, Vật lý, Hóa học, Ngữ văn, Tiếng Anh, Lịch sử, Địa lý, Sinh học, Tin học.
  + Điều kiện 3: Có chứng chỉ IELTS từ 8.0 trở lên (nếu học tại cơ sở Hà Nội / TP. Hồ Chí Minh) hoặc từ 7.0 trở lên (nếu học tại cơ sở Đà Nẵng / Cần Thơ). Chứng chỉ còn hạn tại thời điểm nộp hồ sơ xét tuyển.
  + Điều kiện 4: Đạt thành tích cao hoặc đóng góp nổi bật trong các hoạt động nghệ thuật, văn hóa, xã hội, thể thao.
- Quy trình: Thí sinh thỏa mãn điều kiện trên sẽ THAM GIA PHỎNG VẤN HỌC BỔNG cùng Hội đồng chuyên môn để quyết định mức học bổng (30% - 100%).
- Lưu ý đặc biệt: Thí sinh không đạt phỏng vấn vẫn sẽ mặc định được cấp học bổng Golden Compass (nếu xét theo điều kiện 1, 2, 4) hoặc Golden Passport (nếu xét theo điều kiện 3).
- Hình thức áp dụng: Trừ thẳng vào tiền học phí các học kỳ chuyên ngành.

2.2 HỌC BỔNG GOLDEN PASSPORT (Giảm 20% học phí chuyên ngành)
- Điều kiện: IELTS từ 7.0 trở lên (học tại Hà Nội / TP.HCM) hoặc IELTS từ 6.0 trở lên (học tại Đà Nẵng / Cần Thơ).
- Giá trị: Trừ thẳng vào học phí các kỳ học chuyên ngành.

2.3 HỌC BỔNG SILVER PASSPORT (Giảm 15% học phí chuyên ngành)
- Điều kiện: IELTS từ 6.0 trở lên (học tại Hà Nội / TP.HCM) hoặc IELTS từ 5.5 trở lên (học tại Đà Nẵng / Cần Thơ).
- Giá trị: Trừ thẳng vào học phí các kỳ học chuyên ngành.

2.4 HỌC BỔNG GOLDEN COMPASS (Trị giá 35.000.000 VNĐ)
- Điều kiện xét duyệt (thỏa mãn 1 trong các điều kiện):
  + Điều kiện 1: Tổng điểm trung bình 3 môn bất kỳ (Toán, Văn, Anh, Lý, Hóa, Sinh, Sử, Địa, Tin) của cả năm lớp 11 hoặc HK1 lớp 12 hoặc cả năm lớp 12 đạt từ 25 điểm trở lên. Trong tổ hợp phải có ít nhất 1 trong 2 môn Toán hoặc Ngữ Văn.
  + Điều kiện 2: Tổng điểm 3 môn thi tốt nghiệp THPT năm 2025 đạt từ 25 điểm trở lên (không nhân hệ số, không tính điểm ưu tiên).
  + Điều kiện 3: Tốt nghiệp các chương trình cấp chứng chỉ A-Level/IB và không có môn nào dưới điểm C.
- Hình thức áp dụng: Trừ đều vào học phí các kỳ học tiếng Anh và học kỳ chuyên ngành, mỗi lần 5.000.000 VNĐ cho đến khi hết 35 triệu.

2.5 HỌC BỔNG SILVER COMPASS (Trị giá 25.000.000 VNĐ)
- Điều kiện xét duyệt (thỏa mãn 1 trong các điều kiện):
  + Điều kiện 1: Tổng điểm trung bình 3 môn học bất kỳ (Toán, Văn, Anh, Lý, Hóa, Sinh, Sử, Địa, Tin) của lớp 11, HK1 lớp 12 hoặc cả năm lớp 12 đạt từ 23 điểm trở lên. Có ít nhất 1 môn Toán hoặc Ngữ Văn trong tổ hợp.
  + Điều kiện 2: Tổng điểm 3 môn thi tốt nghiệp THPT năm 2025 đạt từ 23 điểm trở lên (không nhân hệ số, không điểm ưu tiên).
- Hình thức áp dụng: Trừ đều vào học phí các kỳ học tiếng Anh và chuyên ngành, mỗi lần 5.000.000 VNĐ cho đến hết 25 triệu.

2.6 ƯU ĐÃI CÔNG NGHỆ (Trị giá 5.000.000 VNĐ/suất)
- Áp dụng cho thí sinh trúng tuyển và hoàn thành đóng phí nhập học trước ngày 31/07/2025.
- Số lượng giới hạn: 300 suất đầu tiên toàn hệ thống.
- Không áp dụng chung với học bổng hoặc các chương trình ưu đãi khác. Trừ trực tiếp vào phí nộp lần đầu.

2.7 ƯU ĐÃI DÀNH CHO HỌC SINH THPT FPT (Trị giá 25.000.000 VNĐ)
- Áp dụng cho học sinh tốt nghiệp từ hệ thống THPT FPT.
- Hình thức áp dụng: Trừ đều vào học phí các kỳ tiếng Anh và học kỳ chuyên ngành, mỗi lần 5.000.000 VNĐ cho đến khi hết trị giá ưu đãi.

2.8 ƯU ĐÃI DÀNH CHO CÁN BỘ NHÂN VIÊN FPT EDUCATION VÀ NGƯỜI THÂN
- Mức ưu đãi: Giảm 30% học phí theo quy chế nội bộ FE (Quyết định số 02/QĐ-CTGDFPT).

II. CÁC QUY ĐỊNH CHUNG VỀ HỌC BỔNG & ƯU ĐÃI

1. Phí giữ học bổng: Thí sinh đủ điều kiện nhận học bổng cần nộp phí giữ học bổng bằng học phí kỳ tiếng Anh đầu tiên trừ đi phần học bổng/ưu đãi được hưởng. Khoản phí này không hoàn lại và sẽ chuyển thành học phí chính thức khi nhập học.
2. Quy tắc trùng lặp: Trường hợp thí sinh thỏa mãn nhiều loại học bổng, ưu đãi thì chỉ được hưởng 01 loại có giá trị lớn nhất.
3. Chuyển nhượng và quy đổi: Tất cả học bổng, ưu đãi đều đích danh, không thể chuyển nhượng cho người khác và không có giá trị quy đổi thành tiền mặt.
4. Phạm vi áp dụng: Học bổng chỉ áp dụng trừ vào học phí chuẩn, không bao gồm lệ phí tuyển sinh hay các chi phí hoạt động, giáo trình ngoài học phí.
5. Tổng định mức cấp phát: Tổng số tiền học bổng thực tế cấp ra không vượt quá 10% tổng học phí chuẩn của toàn khóa tuyển sinh thực tế. Hội đồng Tuyển sinh Greenwich Vietnam có thể điều chỉnh số lượng phân bổ suất học bổng giữa các cơ sở (Hà Nội, TP.HCM, Đà Nẵng, Cần Thơ) tùy theo tình hình đăng ký thực tế.`,
  }
];
