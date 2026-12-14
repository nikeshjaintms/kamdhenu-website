import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.jsonl');

export async function saveEnquiry(payload) {
  const reference = `KAM-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString('hex')
    .toUpperCase()}`;

  const record = {
    reference,
    receivedAt: new Date().toISOString(),
    ...payload,
  };

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(ENQUIRIES_FILE, `${JSON.stringify(record)}\n`, 'utf8');

  return record;
}
