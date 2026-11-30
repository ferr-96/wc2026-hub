const LARK_WEBHOOK_URL = process.env.LARK_WEBHOOK_URL;

export interface LarkMessage {
  msg_type: 'text' | 'interactive';
  content: {
    text?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
  };
}

export async function sendLarkMessage(
  message: LarkMessage,
  webhookUrl?: string,
): Promise<boolean> {
  const url = webhookUrl || LARK_WEBHOOK_URL;
  if (!url) {
    console.warn('[lark] No webhook URL configured — skipping message');
    return false;
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });

    if (!res.ok) {
      console.error(`[lark] Webhook returned ${res.status}: ${await res.text()}`);
      return false;
    }

    return true;
  } catch (err) {
    console.error('[lark] Failed to send message:', err);
    return false;
  }
}

export async function sendLarkText(text: string, webhookUrl?: string): Promise<boolean> {
  return sendLarkMessage({ msg_type: 'text', content: { text } }, webhookUrl);
}
