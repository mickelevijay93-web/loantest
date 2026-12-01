const cron = require('node-cron');
const db = require('../db');
const { sendEmail } = require('../services/emailService');
const { sendPush } = require('../services/pushService');

async function runReminders() {
  const data = db.read();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let count = 0;

  for (const loan of data.loans) {
    if (loan.status !== 'active') continue;
    const customer = data.customers.find(c => c.id === loan.customerId);
    if (!customer) continue;

    const due = new Date(loan.dueDate);
    const days = Math.round((due - today) / 86400000);
    if (days > 3) continue;

    const title = days < 0 ? 'Loan overdue' : 'Loan due soon';
    const text =
      'Hello ' + customer.name + ', your loan of Rs ' + loan.amount +
      (days < 0
        ? ' was due on ' + loan.dueDate + '. Please pay now.'
        : ' is due on ' + loan.dueDate + '.');

    try {
      await sendEmail(customer.email, title, text);
      await sendPush(customer.fcmToken, title, text);
    } catch (e) {
      console.log('Reminder error', e.message);
    }

    data.reminders.push({
      id: Date.now().toString() + count,
      customerName: customer.name,
      phone: customer.phone,
      title,
      text,
      createdAt: new Date().toISOString()
    });
    count++;
  }

  db.write(data);
  return count;
}

function startReminderJob() {
  const schedule = process.env.REMINDER_CRON || '0 9 * * *';
  cron.schedule(schedule, runReminders);
  console.log('Reminder job scheduled: ' + schedule);
}

module.exports = { runReminders, startReminderJob };