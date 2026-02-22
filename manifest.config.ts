import { defineManifest } from '@crxjs/vite-plugin'
import pkg from './package.json'

export default defineManifest({
  manifest_version: 3,
  name: 'LocalStorage Sync',
  version: pkg.version,
  description: 'Копирование localStorage данных между сайтами',
  homepage_url: 'https://github.com/your-username/copy-ls',
  minimum_chrome_version: '88',
  icons: {
    16: 'public/logo-16.png',
    48: 'public/logo-48.png',
    128: 'public/logo.png',
  },
  action: {
    default_icon: {
      16: 'public/logo-16.png',
      48: 'public/logo-48.png',
      128: 'public/logo.png',
    },
    default_title: 'LocalStorage Sync',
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
  web_accessible_resources: [
    {
      resources: ['privacy_policy.html'],
      matches: ['<all_urls>'],
    },
  ],
})
