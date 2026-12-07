YªçŠx-®éÜj×¢ëiºÚ+Š§j[h‘éÜ¢éíç¿S¢Ö¥¢ëiºÙbë5var express = require('express');
var config = require('../config');
var store = require('../lib/store');
var reports = require('../lib/reports');
varã¿m¢G§²ÚîÆ­yĞfunction (req, res) {
  if (req.query.key != config.adminKey) return res.sendStatus(403);
  res.json(store.read());
});

module.exports = router;
