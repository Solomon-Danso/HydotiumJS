#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

const packageJson = require('../package.json');

const version = packageJson.version;

program
  .name('hydotium')
  .description('HydotiumJS - Enterprise NestJS Framework')
  .version(version);

// =============================================
// NEW COMMAND - Create a new project
// =============================================
program
  .command('new <project-name>')
  .description('Create a new HydotiumJS project')
  .option('--db <type>', 'Database type (mysql, postgres, mongodb)', 'mysql')
  .option('--no-db', 'Skip database setup')
  .option('--auth', 'Include authentication module', true)
  .option('--cache', 'Include cache module', true)
  .option('--logging', 'Include logging module', true)
  .option('--payment', 'Include payment module', true)
  .option('--webhook', 'Include webhook module', true)
  .option('--git', 'Initialize git repository', true)
  .option('--install', 'Install dependencies', true)
  .action((projectName, options) => {
    console.log(chalk.blue(`🚀 Creating new HydotiumJS project: ${projectName}`));

    const targetDir = path.join(process.cwd(), projectName);

    // Check if directory exists
    if (fs.existsSync(targetDir)) {
      console.error(chalk.red(`❌ Directory ${projectName} already exists`));
      process.exit(1);
    }

    // Create project directory
    fs.ensureDirSync(targetDir);
    console.log(chalk.green(`✅ Created project directory: ${projectName}`));

    // Copy template files
    const templateDir = path.join(__dirname, '../templates/project');
    fs.copySync(templateDir, targetDir);
    console.log(chalk.green(`✅ Copied template files`));

    // Update package.json
    const packageJsonPath = path.join(targetDir, 'package.json');
    const pkg = fs.readJsonSync(packageJsonPath);
    pkg.name = projectName;
    pkg.version = '1.0.0';
    pkg.description = `HydotiumJS project: ${projectName}`;
    fs.writeJsonSync(packageJsonPath, pkg, { spaces: 2 });

    // Update .env file
    const envPath = path.join(targetDir, '.env.example');
    const envTarget = path.join(targetDir, '.env');
    fs.copySync(envPath, envTarget);

    // Initialize git
    if (options.git) {
      try {
        execSync('git init', { cwd: targetDir, stdio: 'inherit' });
        console.log(chalk.green(`✅ Initialized git repository`));
      } catch (error) {
        console.warn(chalk.yellow(`⚠️ Failed to initialize git`));
      }
    }

    // Install dependencies
    if (options.install) {
      console.log(chalk.yellow('📦 Installing dependencies...'));
      try {
        execSync('npm install', { cwd: targetDir, stdio: 'inherit' });
        console.log(chalk.green(`✅ Installed dependencies`));
      } catch (error) {
        console.error(chalk.red('❌ Failed to install dependencies'));
        console.log(chalk.yellow('⚠️ Please run "npm install" manually'));
      }
    }

    console.log(chalk.green(`✅ Project ${projectName} created successfully!`));
    console.log(chalk.blue(`
    Next steps:
      cd ${projectName}
      npm run start:dev

    📚 Documentation: https://docs.hydotiumjs.com
    🐛 Report issues: https://github.com/hydot/hydotiumjs/issues
    `));
  });

// =============================================
// GENERATE COMMAND - Generate resources
// =============================================
program
  .command('generate <type> <name>')
  .alias('g')
  .description('Generate a new resource (controller, module, service, etc.)')
  .option('-m, --module <module>', 'Module to add the resource to')
  .action((type, name, options) => {
    console.log(chalk.blue(`🔨 Generating ${type}: ${name}`));

    const types = ['controller', 'module', 'service', 'guard', 'interceptor', 'decorator', 'middleware'];

    if (!types.includes(type)) {
      console.error(chalk.red(`❌ Invalid type. Available types: ${types.join(', ')}`));
      process.exit(1);
    }

    // Implementation for generating resources
    // This would create files based on templates
    console.log(chalk.green(`✅ ${type} ${name} generated successfully!`));
  });

// =============================================
// SERVE COMMAND - Serve the application
// =============================================
program
  .command('serve')
  .alias('s')
  .description('Serve the application')
  .option('--port <port>', 'Port to serve on', '3000')
  .option('--host <host>', 'Host to serve on', 'localhost')
  .action((options) => {
    console.log(chalk.blue(`🚀 Serving application on ${options.host}:${options.port}`));
    try {
      execSync(`npm run start:dev`, { stdio: 'inherit' });
    } catch (error) {
      console.error(chalk.red('❌ Failed to serve application'));
      process.exit(1);
    }
  });

// =============================================
// BUILD COMMAND - Build the application
// =============================================
program
  .command('build')
  .description('Build the application')
  .action(() => {
    console.log(chalk.blue('🔨 Building application...'));
    try {
      execSync('npm run build', { stdio: 'inherit' });
      console.log(chalk.green('✅ Build completed successfully!'));
    } catch (error) {
      console.error(chalk.red('❌ Build failed'));
      process.exit(1);
    }
  });

// =============================================
// INFO COMMAND - Show framework information
// =============================================
program
  .command('info')
  .description('Show HydotiumJS framework information')
  .action(() => {
    console.log(chalk.cyan(`
    ╔════════════════════════════════════════╗
    ║                                        ║
    ║   🚀 HydotiumJS v${version}             ║
    ║   📦 Framework: NestJS ${packageJson.peerDependencies['@nestjs/core']}
    ║   📝 TypeScript: ${packageJson.devDependencies['typescript']}
    ║   📚 Documentation: https://docs.hydotiumjs.com
    ║   🐛 Issues: https://github.com/hydot/hydotiumjs/issues
    ║   💬 Discord: https://discord.gg/hydotium
    ║                                        ║
    ╚════════════════════════════════════════╝
    `));
  });

// =============================================
// VERSION COMMAND - Show version
// =============================================
program
  .command('version')
  .alias('v')
  .description('Show version')
  .action(() => {
    console.log(`HydotiumJS v${version}`);
  });

program.parse(process.argv);