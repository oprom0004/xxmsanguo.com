import { execSync } from 'node:child_process';

try {
  const token = execSync('gh auth token', { encoding: 'utf8' }).trim();
  console.log('Committing and pushing xxmsanguo.com...');
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat(domain): switch primary subdomain to ox.xxmsanguo.com while keeping ouyi.xxmsanguo.com compatible"', { stdio: 'inherit' });
  execSync(`git push https://${token}@github.com/oprom0004/xxmsanguo.com.git main --force`, { stdio: 'inherit' });
  console.log('✅ Pushed successfully to xxmsanguo.com');
} catch (err) {
  console.error('Error during push:', err.message);
}
