// 以 node 动作身份启动任务脚本，使子进程继承 Actions 运行时环境。
const { spawnSync } = require('node:child_process');
const { existsSync } = require('node:fs');

const script = process.env.INPUT_SCRIPT;

if (!script) {
  console.log('::error::缺少 script 输入');
  process.exit(1);
}

if (!existsSync(script)) {
  console.log(`::error::脚本不存在：${script}`);
  process.exit(1);
}

const r = spawnSync('bash', ['-euo', 'pipefail', script], { stdio: 'inherit' });

if (r.error) {
  console.log(`::error::${r.error.message}`);
  process.exit(1);
}

process.exit(r.status ?? 1);
