const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', (req, res) => res.json(db.read().customers));

router.post('/', (req, res) => {
  const data = db.read();
  const customer = {
    id: Date.now().toString(),
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email,
    fcmToken: req.body.fcmToken || null
  };
  data.customers.push(customer);
  db.write(data);
  res.json(customer);
});

module.exports = router;