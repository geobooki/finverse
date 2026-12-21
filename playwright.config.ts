import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',use:{baseURL:'http://127.0.0.1:3100',browserName:'chromium',launchOptions:{executablePath:'/usr/bin/chromium',args:['--no-sandbox']}},webServer:{command:'pnpm start --port 3100',url:'http://127.0.0.1:3100',reuseExistingServer:false,timeout:120000}});
