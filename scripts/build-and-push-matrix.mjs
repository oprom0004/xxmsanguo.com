import { execSync } from 'node:child_process';

try {
  console.log('Building xxmsanguo.com with 8 recommended cards and full footer matrix...');
  execSync('npm run build', { stdio: 'inherit' });

  const token = execSync('gh auth token', { encoding: 'utf8' }).trim();
  execSync('git add .', { stdio: 'inherit' });
  execSync('git commit -m "feat(matrix): expand recommended cards to 8 items and build full 3-cluster footer navigation matrix for ox.xxmsanguo.com"', { stdio: 'inherit' });
  execSync(`git push https://${token}@github.com/oprom0004/xxmsanguo.com.git main`, { stdio: 'inherit' });
  console.log('✅ xxmsanguo.com Matrix Deployed successfully!');
} catch (err) {
  console.error('Error:', err.message);
}
