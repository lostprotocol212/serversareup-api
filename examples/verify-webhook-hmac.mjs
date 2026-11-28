import crypto from 'node:crypto';

/**
 * Verifies an HMAC-SHA256 webhook signature header (`X-SAU-Signature` / `sha256=<hex>`)
 * using constant-time comparison.
 */
export function verifyWebhookSignature(rawBody, signatureHeader, webhookSecret) {
  if (!rawBody || !signatureHeader || !webhookSecret) return false;
  const sigStr = String(signatureHeader);
  if (sigStr.length > 256) return false;
  const providedHex = sigStr.replace(/^sha256=/i, '').trim();
  if (!/^[a-f0-9]{64}$/i.test(providedHex)) return false;

  const expectedHex = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(providedHex.toLowerCase(), 'hex'),
    Buffer.from(expectedHex.toLowerCase(), 'hex'),
  );
}
