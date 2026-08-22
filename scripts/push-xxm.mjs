import { execSync } from 'node:child_process';

try {
  console.log('Building xxmsanguo.com...');
  execSync('npm run build', { stdio: 'inherit' });

  const token = execSync('gh auth token', { encoding: 'utf8' }).trim();
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat(links): add comprehensive footer partner matrix pointing to ox.xxmsanguo.com"', { stdio: 'inherit' });
  execSync(`git push https://${token}@github.com/oprom0004/xxmsanguo.com.git main`, { stdio: 'inherit' });
  console.log('✅ xxmsanguo.com Pushed successfully!');
} catch (err) {
  console.error('Error:', err.message);
}
