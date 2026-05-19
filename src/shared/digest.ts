import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { sendLarkMessage } from './lark.js';

const DIGEST_WEBHOOK = process.env.LARK_DIGEST_WEBHOOK_URL || process.env.LARK_WEBHOOK_URL;

function readTaskFile(path: string): string {
  if (!existsSync(path)) return '_File not found_';
  const content = readFileSync(path, 'utf-8');
  const lines = content.split('\n').filter((l) => l.trim());
  return lines.slice(0, 30).join('\n') || '_Empty_';
}

function getTodayGitLog(): string {
  try {
    const today = new Date().toISOString().split('T')[0];
    const log = execSync(`git log --oneline --since="${today} 00:00:00" --no-color`, {
      encoding: 'utf-8',
      timeout: 5000,
    }).trim();
    return log || '_No commits today_';
  } catch {
    return '_Git log unavailable_';
  }
}

function extractSection(content: string, heading: string): string[] {
  const lines = content.split('\n');
  const items: string[] = [];
  let inSection = false;

  for (const line of lines) {
    if (line.startsWith('## ') && line.includes(heading)) {
      inSection = true;
      continue;
    }
    if (inSection && line.startsWith('## ')) break;
    if (inSection && line.trim().startsWith('- [x]')) {
      items.push(line.trim().replace('- [x] ', ''));
    }
  }
  return items;
}

export async function sendDailyDigest(): Promise<boolean> {
  const todoContent = existsSync('tasks/todo.md')
    ? readFileSync('tasks/todo.md', 'utf-8')
    : '';

  const completedToday = extractSection(todoContent, '');
  const decisionsPreview = readTaskFile('tasks/decisions.md');
  const parkingLotPreview = readTaskFile('tasks/parking-lot.md');
  const gitLog = getTodayGitLog();

  const today = new Date().toISOString().split('T')[0];

  const card = {
    msg_type: 'interactive' as const,
    content: {
      card: {
        header: {
          title: { tag: 'plain_text', content: `WC2026-Hub Daily Digest — ${today}` },
          template: 'blue',
        },
        elements: [
          {
            tag: 'div',
            text: {
              tag: 'lark_md',
              content: `**Commits Today:**\n\`\`\`\n${gitLog}\n\`\`\``,
            },
          },
          {
            tag: 'div',
            text: {
              tag: 'lark_md',
              content: `**Completed Tasks:** ${completedToday.length > 0 ? completedToday.map((t) => `\n- ${t}`).join('') : '\n_None today_'}`,
            },
          },
          {
            tag: 'div',
            text: {
              tag: 'lark_md',
              content: `**Recent Decisions:**\n${decisionsPreview.split('\n').slice(-10).join('\n')}`,
            },
          },
          {
            tag: 'div',
            text: {
              tag: 'lark_md',
              content: `**Parking Lot:**\n${parkingLotPreview.split('\n').slice(-5).join('\n')}`,
            },
          },
        ],
      },
    },
  };

  return sendLarkMessage(card, DIGEST_WEBHOOK);
}
