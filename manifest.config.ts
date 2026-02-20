import { defineManifest } from '@crxjs/vite-plugin';

export default defineManifest({
  manifest_version: 3,
  name: 'Cookie Snatcher',
  version: '1.1.0',
  description: 'View, copy, filter, search, and manage cookies, localStorage, and sessionStorage via the Side Panel.',
  permissions: [
    'cookies',
    'tabs',
    'activeTab',
    'storage',
    'scripting',
    'sidePanel',
    'downloads'
  ],
  host_permissions: ['<all_urls>'],
  minimum_chrome_version: '114',
  action: {
    default_title: 'Open Cookie Snatcher',
    default_icon: {
      '16': 'icons/icon16.png',
      '48': 'icons/icon48.png',
      '128': 'icons/icon128.png'
    }
  },
  background: {
    service_worker: 'background.js'
  },
  content_scripts: [
    {
      matches: ['<all_urls>'],
      js: ['content-script.js'],
      run_at: 'document_idle'
    }
  ],
  side_panel: {
    default_path: 'index.html'
  },
  icons: {
    '16': 'icons/icon16.png',
    '48': 'icons/icon48.png',
    '128': 'icons/icon128.png'
  }
});
