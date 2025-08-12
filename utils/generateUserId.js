
const Counter = require('../models/Counter');

async function getNextUserId() {
  const counter = await Counter.findOneAndUpdate(
    { name: 'userId' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  const seqNum = counter.seq;
  
  return `USER${seqNum.toString().padStart(3, '0')}`;
}

module.exports = getNextUserId;
