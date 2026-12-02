/**
 * L'Éclat Beauté — Google Apps Script đồng bộ TÀI KHOẢN (Users) & ĐƠN HÀNG (Orders) sang Google Sheets
 * Đã tích hợp khóa xác thực (SECRET_TOKEN) và chống Formula Injection (=, +, -, @).
 */

var SECRET_TOKEN = 'LECLAT_SYNC_2026'; // Đổi chuỗi này trùng khớp với SHEET_SECRET trong app.js khi triển khai thật

function sanitizeCell(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number' || typeof val === 'boolean') return val;
  var s = String(val);
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || '{}');
    if (SECRET_TOKEN && payload.secret !== SECRET_TOKEN) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: 'unauthorized' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    if (payload.sheetType === 'ORDER') {
      var orderSheet = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
      if (orderSheet.getLastRow() === 0) {
        orderSheet.appendRow(['Thời gian', 'Mã đơn', 'Khách hàng', 'Email', 'SĐT', 'Địa chỉ', 'Sản phẩm', 'Thanh toán', 'Gói quà / Thiệp', 'Tổng tiền', 'Trạng thái']);
      }
      var o = payload.order || payload;
      orderSheet.appendRow([
        sanitizeCell(o.timestamp || now),
        sanitizeCell(o.id || ''),
        sanitizeCell(o.customer || ''),
        sanitizeCell(o.customerEmail || ''),
        sanitizeCell(o.phone || ''),
        sanitizeCell(o.address || ''),
        sanitizeCell(o.itemsSummary || ''),
        sanitizeCell(o.payment || ''),
        sanitizeCell(o.giftWrap ? ('Có gói quà: ' + (o.giftNote || '')) : 'Không'),
        Number(o.total || 0),
        sanitizeCell(o.status || 'Chờ xác nhận')
      ]);
      return ContentService.createTextOutput(JSON.stringify({ status: 'ok', type: 'ORDER' })).setMimeType(ContentService.MimeType.JSON);
    }

    var userSheet = ss.getSheetByName('Users') || ss.insertSheet('Users');
    if (userSheet.getLastRow() === 0) {
      userSheet.appendRow(['Thời gian', 'Hành động', 'ID', 'Họ tên', 'Email', 'SĐT', 'Quyền', 'Nguồn', 'Số SP yêu thích']);
    }
    var rows = Array.isArray(payload.users) ? payload.users : [payload];
    rows.forEach(function(u) {
      userSheet.appendRow([
        sanitizeCell(u.timestamp || now),
        sanitizeCell(u.action || 'LOGIN'),
        sanitizeCell(u.id || ''),
        sanitizeCell(u.name || ''),
        sanitizeCell(u.email || ''),
        sanitizeCell(u.phone || ''),
        sanitizeCell(u.role || 'customer'),
        sanitizeCell(u.provider || 'Email'),
        Number(u.wishlistCount || 0)
      ]);
    });

    return ContentService.createTextOutput(JSON.stringify({ status: 'ok', type: 'USERS', count: rows.length })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}
