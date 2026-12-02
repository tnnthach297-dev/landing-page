/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — API KHO DỰ ÁN DEMO CHO ĐÁ WEB (TẦNG LITE)
 * ============================================================================
 *
 * HƯỚNG DẪN CÀI ĐẶT TRONG 3 BƯỚC (CHỈ LÀM 1 LẦN DUY NHẤT):
 *
 * BƯỚC 1: Tạo 1 file Google Sheets mới, đặt tên tab đầu tiên là "Demo" (hoặc giữ nguyên Sheet1).
 *         Tạo dòng tiêu đề (Hàng 1) gồm ĐÚNG 8 cột sau (từ cột A đến cột H):
 *         A1: id
 *         B1: tenMon       (Tên dự án demo, vd: Quán Cà Phê Rang Xay)
 *         C1: giaBan       (Gói hoặc giá, vd: Gói PRO hoặc 1.500.000đ)
 *         D1: phanLoai     (Ngành hàng để lọc, vd: Cà phê, Trà sữa, Tiệm hoa, Spa)
 *         E1: moTa         (Mô tả ngắn 1-2 dòng)
 *         F1: trangThai    (Có sẵn | Bán chạy | Món mới | Hết hàng)
 *         G1: linkAnh      (Link ảnh preview dạng https://...)
 *         H1: linkDemo     (Link website demo thật dạng https://...)
 *
 * BƯỚC 2: Trên thanh menu Google Sheets, vào: Tiện ích mở rộng -> Apps Script.
 *         Xóa hết code mặc định và dán toàn bộ hàm doGet() bên dưới vào -> bấm Lưu.
 *
 * BƯỚC 3: Bấm nút "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment):
 *         - Chọn loại: "Ứng dụng web" (Web app)
 *         - Thực thi dưới tư cách: "Tôi" (Me)
 *         - Ai có quyền truy cập: "Bất kỳ ai" (Anyone)
 *         -> Bấm "Triển khai" -> Copy "URL ứng dụng web" dán vào biến `apiURL` trong file script.js.
 *
 * TỪ LÚC NÀY: Mỗi khi bạn làm xong 1 dự án demo mới, chỉ cần mở Google Sheets
 *             thêm 1 dòng mới là Landing Page tự động hiển thị ngay!
 */

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      return jsonResponse([]);
    }

    var sheets = spreadsheet.getSheets();
    if (!sheets || sheets.length === 0) {
      return jsonResponse([]);
    }

    var sheet = sheets[0];
    if (sheet.getLastRow() < 2 || sheet.getLastColumn() < 1) {
      return jsonResponse([]);
    }

    var rows = sheet.getDataRange().getValues();
    if (!rows || rows.length < 2) {
      return jsonResponse([]);
    }

    var headers = rows[0].map(function (h) {
      return h === null || h === undefined ? '' : String(h).trim();
    });

    // Tìm vị trí cột tenMon động thay vì hardcode cột B (index 1)
    var tenMonIndex = -1;
    for (var h = 0; h < headers.length; h++) {
      if (headers[h].toLowerCase() === 'tenmon') {
        tenMonIndex = h;
        break;
      }
    }

    var result = [];
    for (var i = 1; i < rows.length; i++) {
      var row = rows[i];

      if (tenMonIndex !== -1) {
        var tenMonVal = row[tenMonIndex];
        if (tenMonVal === null || tenMonVal === undefined || String(tenMonVal).trim() === '') {
          continue;
        }
      } else {
        // Fallback nếu sheet không có cột tenMon: bỏ qua dòng hoàn toàn trống
        var hasAnyValue = false;
        for (var c = 0; c < row.length; c++) {
          if (row[c] !== null && row[c] !== undefined && String(row[c]).trim() !== '') {
            hasAnyValue = true;
            break;
          }
        }
        if (!hasAnyValue) continue;
      }

      var item = {};
      for (var j = 0; j < headers.length; j++) {
        if (headers[j]) {
          var cellVal = row[j];
          item[headers[j]] = cellVal === null || cellVal === undefined ? '' : cellVal;
        }
      }
      result.push(item);
    }

    return jsonResponse(result);
  } catch (err) {
    return jsonResponse({ data: [], error: String(err && err.message ? err.message : err) });
  }
}
