const crypto = require('crypto');

export default function handler(req, res) {
const VERIFICATION_TOKEN = 'chromethump_ebay_deletion_webhook_2024';
  const ENDPOINT_URL = 'https://chromethump-webhook.vercel.app/api/ebay-deletion';

  if (req.method === 'GET') {
    const challengeCode = req.query.challenge_code;
    if (!challengeCode) return res.status(400).json({ error: 'No challenge code' });

    const hash = crypto
      .createHash('sha256')
      .update(challengeCode + VERIFICATION_TOKEN + ENDPOINT_URL)
      .digest('hex');

    return res.status(200).json({ challengeResponse: hash });
  }

  if (req.method === 'POST') {
    return res.status(200).send('OK');
  }

  res.status(405).send('Method Not Allowed');
}
