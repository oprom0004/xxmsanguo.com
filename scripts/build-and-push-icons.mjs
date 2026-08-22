import { execSync } from 'node:child_process';

try {
  console.log('Building xxmsanguo.com with rich colorful SVG icons and clean floating bar...');
  execSync('npm run build', { stdio: 'inherit' });

  const token = execSync('gh auth token', { encoding: 'utf8' }).trim();
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat(ui): enrich recommended card icons with colorful bespoke SVGs and optimize floating quick links"', { stdio: 'inherit' });
  execSync(`git push https://${token}@github.com/oprom0004/xxmsanguo.com.git main`, { stdio: 'inherit' });
  console.log('✅ xxmsanguo.com Colorful Icons Deployed successfully!');
} catch (err) {
  console.error('Error:', err.message);
}
