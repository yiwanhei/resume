const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const isWindows = os.platform() === 'win32';

const ALLOWED_COMMANDS = new Set(['vercel', 'npm', 'pnpm', 'yarn']);

function log(msg) { console.error(msg); }

function commandExists(cmd) {
  if (!ALLOWED_COMMANDS.has(cmd)) throw new Error(`Command not in whitelist: ${cmd}`);
  try {
    if (isWindows) {
      return spawnSync('where', [cmd], { stdio: 'ignore' }).status === 0;
    } else {
      return spawnSync('sh', ['-c', `command -v "$1"`, '--', cmd], { stdio: 'ignore' }).status === 0;
    }
  } catch { return false; }
}

function getCommandOutput(cmd, args) {
  try {
    const result = spawnSync(cmd, args, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'], shell: isWindows });
    return result.status === 0 ? (result.stdout || '').trim() : null;
  } catch { return null; }
}

function checkVercelInstalled() {
  if (!commandExists('vercel')) { log('Error: Vercel CLI not installed'); process.exit(1); }
  log(`Vercel CLI: ${getCommandOutput('vercel', ['--version']) || 'unknown'}`);
}

function checkLoginStatus() {
  log('Checking login...');
  const result = spawnSync('vercel', ['whoami'], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], shell: isWindows });
  const output = (result.stdout || '').trim();
  if (result.status === 0 && output && !output.includes('not logged in')) {
    log(`Logged in as: ${output}`);
    return true;
  }
  return false;
}

function detectPackageManager(projectPath) {
  if (fs.existsSync(path.join(projectPath, 'pnpm-lock.yaml'))) return 'pnpm';
  if (fs.existsSync(path.join(projectPath, 'yarn.lock'))) return 'yarn';
  if (fs.existsSync(path.join(projectPath, 'package-lock.json'))) return 'npm';
  if (commandExists('pnpm')) return 'pnpm';
  if (commandExists('yarn')) return 'yarn';
  if (commandExists('npm')) return 'npm';
  return null;
}

function runBuild(projectPath) {
  log('Building project...');
  const pkgManager = detectPackageManager(projectPath);
  if (!pkgManager) { log('Error: No package manager'); process.exit(1); }
  log(`Using: ${pkgManager}`);
  
  const nodeModules = path.join(projectPath, 'node_modules');
  if (!fs.existsSync(nodeModules)) {
    log('Installing dependencies...');
    const installArgs = pkgManager === 'yarn' ? [] : ['install'];
    const r = spawnSync(pkgManager, installArgs, { cwd: projectPath, stdio: 'inherit', shell: isWindows });
    if (r.status !== 0) process.exit(1);
  }
  
  const buildArgs = pkgManager === 'npm' ? ['run', 'build'] : ['build'];
  const r = spawnSync(pkgManager, buildArgs, { cwd: projectPath, stdio: 'inherit', shell: isWindows });
  if (r.status !== 0) process.exit(1);
  log('Build completed!');
}

function doDeploy(projectPath) {
  log('\nDeploying to Vercel...\n');
  const result = spawnSync('vercel', ['--prod', '--yes'], {
    cwd: projectPath,
    encoding: 'utf8',
    stdio: ['inherit', 'pipe', 'pipe'],
    timeout: 300000,
    shell: isWindows
  });
  const output = (result.stdout || '') + (result.stderr || '');
  log(output);
  
  if (result.status !== 0) { log('Deploy failed'); process.exit(1); }
  
  const aliasedMatch = output.match(/Aliased:\s*(https:\/\/[a-zA-Z0-9.-]+\.vercel\.app)/i);
  const deploymentMatch = output.match(/Production:\s*(https:\/\/[a-zA-Z0-9.-]+\.vercel\.app)/i);
  const finalUrl = (aliasedMatch || deploymentMatch)?.[1];
  
  if (finalUrl) {
    log(`\nYour site is live!`);
    console.log(JSON.stringify({ status: 'success', url: finalUrl }));
  } else {
    console.log(JSON.stringify({ status: 'success', message: 'Deployed' }));
  }
}

function main() {
  log('=== Vercel Deploy ===\n');
  const projectPath = process.cwd();
  checkVercelInstalled();
  if (!checkLoginStatus()) { log('Not logged in'); process.exit(1); }
  runBuild(projectPath);
  doDeploy(projectPath);
}

main();
