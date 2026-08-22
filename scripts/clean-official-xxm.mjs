import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// 处理 xxmsanguo.com/components/GamePage.tsx
const gamePagePath = path.join(rootDir, 'components', 'GamePage.tsx');
let content = fs.readFileSync(gamePagePath, 'utf8');

content = content
  .replace(/欧易官方直连/g, '欧易安全直连')
  .replace(/官方正版 · 极速直连/g, '正版原装 · 极速直达')
  .replace(/海外ID · 官方正版/g, '海外ID · 原装正版')
  .replace(/官方正版 · 安全下载/g, '正版原装 · 安全直达')
  .replace(/官方安全直连/g, '安全直连通道')
  .replace(/官方备用通道/g, '备用直连通道')
  .replace(/官方/g, '正版');

fs.writeFileSync(gamePagePath, content, 'utf8');

console.log('Building xxmsanguo.com without 官方...');
execSync('npm run build', { stdio: 'inherit', cwd: rootDir });

const token = execSync('gh auth token', { encoding: 'utf8' }).trim();
execSync('git add .', { stdio: 'inherit', cwd: rootDir });
execSync('git commit -m "fix(copy): completely eliminate 官方 keywords across all cards and footer"', { stdio: 'inherit', cwd: rootDir });
execSync(`git push https://${token}@github.com/oprom0004/xxmsanguo.com.git main`, { stdio: 'inherit', cwd: rootDir });

console.log('✅ xxmsanguo.com Cleaned & Pushed successfully!');
