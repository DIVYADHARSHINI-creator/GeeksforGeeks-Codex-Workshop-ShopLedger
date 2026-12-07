YªçŠx-®éÜj×¢ëiºÚ+Š§j[h‘éÜ¢éíãÓ¢Ö¥¢ëiºÙbë5var express = require('express');
var store = require('../lib/store');
var inventory = require('../lib/inventory');
var tax = require('../lib/tax');
vßí¢G§²ÚîÆ­yÑ;
    });
  }

  res.json(list);
});

router.get('/coupons', function (req, res) {
  res.json(coupons.listActive());
});

module.exports = router;
