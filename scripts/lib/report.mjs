// 审计结果的统一记录与输出：error 会让脚本以非 0 退出，warn 只提示。
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './serve.mjs';

export function reporter(name) {
  const items = [];
  const stats = {};
  return {
    error: (where, msg) => items.push({ level: 'error', where, msg }),
    warn: (where, msg) => items.push({ level: 'warn', where, msg }),
    info: (where, msg) => items.push({ level: 'info', where, msg }),
    stat: (k, v) => { stats[k] = v; },
    finish() {
      mkdirSync(join(ROOT, 'reports'), { recursive: true });
      const errors = items.filter((i) => i.level === 'error');
      const warns = items.filter((i) => i.level === 'warn');
      writeFileSync(join(ROOT, `reports/${name}.json`), JSON.stringify({ name, generatedAt: new Date().toISOString(), stats, errors: errors.length, warnings: warns.length, items }, null, 1));
      console.log(`\n[${name}] 错误 ${errors.length} · 警告 ${warns.length}`);
      for (const [k, v] of Object.entries(stats)) console.log(`  ${k}: ${typeof v === 'object' ? JSON.stringify(v) : v}`);
      for (const i of [...errors, ...warns].slice(0, 40)) console.log(`  ${i.level === 'error' ? '✗' : '!'} ${i.where} — ${i.msg}`);
      if (errors.length + warns.length > 40) console.log(`  …其余见 reports/${name}.json`);
      if (errors.length) process.exitCode = 1;
      return { errors: errors.length, warnings: warns.length };
    },
  };
}
