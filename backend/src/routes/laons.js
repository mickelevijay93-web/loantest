const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', (req, res) => res.json(db.read().loans));

router.post('/', (req, res) => {
  const data = db.read();
  const loan = {
    id: Date.now().toString(),
    customerId: req.body.customerId,
    amount: Number(req.body.amount),
    dueDate: req.body.dueDate,
    status: 'active'
  };
  data.loans.push(loan);
  db.write(data);
  res.json(loan);
});

router.post('/:id/paid', (req, res) => {
  const data = db.read();
  const loan = data.loans.find(l => l.id === req.params.id);
  if (!loan) return res.status(404).json({ error: 'Not found' });
  loan.status = 'paid';
  db.write(data);
  res.json(loan);
});

module.exports = router;