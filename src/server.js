const express = require('express');
const { rateLimit } = require('./rate-limit');
const { createPayment, refundPayment } = require('./payments');

const PORT = process.env.PORT || 3000;
const RATE_LIMIT_PER_MIN = 60;
const apiKey = process.env.ACME_PAYMENTS_KEY;

const app = express();
app.use(express.json());
app.use(rateLimit({ perMinute: RATE_LIMIT_PER_MIN }));

app.post('/v2/payments', auth(apiKey), createPayment);
app.post('/v2/payments/:id/refunds', auth(apiKey), refundPayment);

app.listen(PORT, () => console.log(`payments listening on ${PORT}`));
