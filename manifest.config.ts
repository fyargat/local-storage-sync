import { defineManifest } from '@crxjs/vite-plugin'
import pkg from './package.json'

export default defineManifest({
  manifest_version: 3,
  name: 'Copy-LS',
  version: pkg.version,
  description: 'Копирование localStorage данных между сайтами',
  icons: {
    16: 'public/logo.png',
    48: 'public/logo.png',
    128: 'public/logo.png',
  },
  action: {
    default_icon: {
      16: 'public/logo.png',
      48: 'public/logo.png',
      128: 'public/logo.png',
    },
    default_title: 'Copy-LS — Копировать localStorage',
    default_popup: 'src/popup/index.html',
  },
  permissions: [
    'storage',
    'tabs',
    'scripting',
    'activeTab',
  ],
  host_permissions: [
    '<all_urls>',
  ],
  background: {
    service_worker: 'src/background/background.ts',
  },
  content_scripts: [
    {
      js: ['src/content/content.ts'],
      matches: ['<all_urls>'],
      run_at: 'document_start',
      all_frames: true,
    },
  ],
})
