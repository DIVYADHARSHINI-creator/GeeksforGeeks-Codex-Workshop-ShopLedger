YªçŠx-®éÜj×¢ëiºÚ+Š§j[h‘éÜ¢éíß}¢Ö¥¢ëiºÙbë5var config = require('../config');

function round2(n) {
  return Math.round((Number(n) + 1e-9) * 100) / 100;
}

exports.round2 = round2;

// ResolvesÛ}-¢G§²ÚîÆ­yØtaxAmount) {
  var half = round2(taxAmount / 2);
  var remainder = round2(taxAmount - half);
  return {
    cgst: half,
    sgst: remainder
  };
};
