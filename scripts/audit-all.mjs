// 依次运行全部静态审计（不含需要浏览器的移动端与性能测试），汇总结果到 reports/audit-summary.json。
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/serve.mjs';

const AUDITS = ['audit-seo', 'audit-keywords', 'audit-anchors', 'audit-articles', 'audit-providers', 'audit-links'];
const summary = [];
for (const a of AUDITS) {
  // 先删旧报告：脚本中途崩溃时不能读到上一次的结果
  rmSync(join(ROOT, 'reports', `${a}.json`), { force: true });
  const res = spawnSync(process.execPath, [join(ROOT, 'scripts', `${a}.mjs`)], { cwd: ROOT, stdio: 'inherit' });
  let rep = {};
  try { rep = JSON.parse(readFileSync(join(ROOT, 'reports', `${a}.json`), 'utf8')); } catch {}
  // 没有生成报告，或报告无错误但进程异常退出，都按“运行失败”计 1 个错误
  const crashed = !rep.errors && (res.status !== 0 && res.status !== 1 || rep.errors == null);
  summary.push({ audit: a, exit: res.status, errors: crashed ? 1 : rep.errors, warnings: rep.warnings ?? null, crashed, stats: rep.stats ?? {} });
}
writeFileSync(join(ROOT, 'reports/audit-summary.json'), JSON.stringify({ generatedAt: new Date().toISOString(), summary }, null, 1));
console.log('\n==== 汇总 ====');
for (const s of summary) console.log(`${s.audit.padEnd(18)} 错误 ${s.errors} · 警告 ${s.warnings}${s.crashed ? `（脚本运行失败，退出码 ${s.exit}）` : ''}`);
if (summary.some((s) => s.errors)) process.exitCode = 1;
