const express = require('express');
const router = express.Router();

router.post('/ask', (req, res) => {
  const { question } = req.body;
  let answer = "Ainda não sei responder isso.";

  if (question.toLowerCase().includes("html")) {
    answer = "<h1>Olá Mundo!</h1>";
  }

  res.json({ answer });
});

module.exports = router;
