const express = require('express');
const router = express.Router();
const {
  getAllQueries,
  replyToQuery,
  deleteQuery,
} = require('../controllers/query.js');

router.get('/query', getAllQueries);
router.post('/reply', replyToQuery);
router.delete("/delete/:id", deleteQuery);

module.exports = router;
