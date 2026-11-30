/**
 * Google Apps Script Backend cho Thiệp Cưới Xuân Giang & Kiều Chinh
 * Tự động tạo 2 sheet: "RSVP" (Xác nhận tham dự) và "Wishes" (Sổ lưu bút lời chúc).
 */

const SHEET_RSVP = 'RSVP';
const SHEET_WISHES = 'Wishes';
const TIMEZONE = 'Asia/Ho_Chi_Minh';

function getOrCreateSheet(ss, sheetName, headers) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatAttendance(code) {
  switch (code) {
    case 'trai':
      return 'Tiệc & Lễ Nhà Trai (27 - 28/12)';
    case 'gai':
      return 'Tiệc & Lễ Nhà Gái (27 - 28/12)';
    case 'both':
      return 'Cả Hai Ngày (27 & 28/12)';
    case 'decline':
      return 'Không thể tham dự';
    default:
      return code || '';
  }
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const nowStr = Utilities.formatDate(new Date(), TIMEZONE, 'dd/MM/yyyy HH:mm');

    if (data.type === 'rsvp') {
      const sheet = getOrCreateSheet(ss, SHEET_RSVP, [
        'Thời gian gửi',
        'Họ và tên',
        'Số điện thoại',
        'Sự kiện tham dự',
        'Số người',
        'Ghi chú',
      ]);

      sheet.appendRow([
        data.submittedAt || nowStr,
        data.name || '',
        data.phone || 'Chưa cung cấp',
        formatAttendance(data.attendance),
        data.attendance === 'decline' ? '0' : (data.guestsCount || '1'),
        data.note || '',
      ]);
    } else {
      const sheet = getOrCreateSheet(ss, SHEET_WISHES, [
        'ID',
        'Thời gian',
        'Họ và tên',
        'Khách bên',
        'Lời chúc',
      ]);

      const id = 'w-' + Date.now();
      sheet.appendRow([
        id,
        nowStr,
        data.name || '',
        data.side || 'chung',
        data.message || '',
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet(ss, SHEET_WISHES, [
      'ID',
      'Thời gian',
      'Họ và tên',
      'Khách bên',
      'Lời chúc',
    ]);

    const rows = sheet.getDataRange().getValues();
    const wishes = [];

    // Bỏ dòng tiêu đề (row 0), duyệt ngược để lời chúc mới nhất lên đầu
    for (let i = rows.length - 1; i >= 1; i--) {
      const [id, createdAt, name, side, message] = rows[i];
      if (!name && !message) continue;
      wishes.push({
        id: String(id || 'row-' + i),
        createdAt: String(createdAt || ''),
        name: String(name || ''),
        side: String(side || 'chung'),
        message: String(message || ''),
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', data: wishes }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
