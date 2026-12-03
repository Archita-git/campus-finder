const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const itemCtrl = require('../controllers/item'); 
const Item = require('../models/Item');
const upload = require("../config/multer");



// ---------- PUBLIC ----------
router.get('/', itemCtrl.getAllItems);         // Search & view list
router.get('/category/:category',itemCtrl.getItemsByCategory);
router.get('/stats/resolved', async (req, res) => {
  try {
    const count = await Item.countDocuments({ status: "Resolved" });
    res.json({ totalResolved: count });
  } catch (err) {
    res.status(500).json({ message: "Error fetching resolved items count" });
  }
});

router.get('/:id',  itemCtrl.getItemsById);

router.post('/', auth.protect, auth.restrictTo('admin','user'),   upload.single("image"), itemCtrl.createItem);

router.patch('/:id/resolve', auth.protect, itemCtrl.resolveItem);

const email = require("../utils/email");

router.get("/test-email", async (req, res) => {
  try {
    await email(
      "archupai05@gmail.com",
      "Campus Finder Test",
      "<h1>Email is working!</h1>"
    );

    res.json({ message: "Email sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

