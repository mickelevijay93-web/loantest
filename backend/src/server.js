require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const customers = require('./routes/customers');
const loans = require('./routes/loans');
const { startReminderJob } = require('./jobs/reminderJob');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Loan reminder API running'));
app.use('/customers', customers);
app.use('/loans', loans);

app.get('/reminders', (req, res) => {
  res.json(db.read().reminders.slice(-50).reverse());
});

app.post('/run-reminders', async (req, res) => {
  const { runReminders } = require('./jobs/reminderJob');
  const count = await runReminders();
  res.json({ sent: count });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Server on port ' + port);
  startReminderJob();
});