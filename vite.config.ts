import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    fs: {
      strict: true,
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,jks}', '**/.git/**',
        '**/.npmrc', '**/.aws/**', '**/.ssh/**', '**/id_rsa*', '**/id_ed25519*',
        '**/credentials', '**/credentials.*', '**/secrets/**', '**/secrets.*',
        '**/*.local', '**/*.draft', '**/*.draft.*', '**/drafts/**',
        '**/*.{zip,tar,tar.gz,tgz,tar.bz2,tar.xz,7z,rar,gz}',
        '**/docs/AI_Evidence_Full.md',
      ],
    },
  },
})
