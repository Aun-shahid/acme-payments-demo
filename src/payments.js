async function createPayment(req, res) {
  const { amount_cents, currency } = req.body; // integer cents, e.g. 1250
  if (!Number.isInteger(amount_cents)) return res.status(400).json({ error: 'amount_cents must be an integer' });
  const payment = await gateway.charge(amount_cents, currency);
  res.status(201).json(payment);
}

async function refundPayment(req, res) {
  const refund = await gateway.refund(req.params.id, req.body.amount_cents);
  res.json(refund);
}

module.exports = { createPayment, refundPayment };
