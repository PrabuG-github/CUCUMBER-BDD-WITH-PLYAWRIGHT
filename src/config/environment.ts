import * as dotenv from 'dotenv';
import * as path from 'path';

//folder/filename.ts

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface IEnvConfig {
  baseUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
  defaultTimeout: number;
  recordVideo: 'on' | 'off' | 'retain-on-failure';
  recordTrace: 'on' | 'off' | 'retain-on-failure';
  takeScreenshot: 'on' | 'off' | 'on-failure';
  logLevel: string;
}

export const Config: IEnvConfig = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  browser: (process.env.BROWSER?.toLowerCase() as 'chromium' | 'firefox' | 'webkit') || 'chromium',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO) || 0,
  viewport: {
    width: Number(process.env.VIEWPORT_WIDTH) || 1920,
    height: Number(process.env.VIEWPORT_HEIGHT) || 1080
  },
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT) || 30000,
  recordVideo: (process.env.RECORD_VIDEO as 'on' | 'off' | 'retain-on-failure') || 'off',
  recordTrace: (process.env.RECORD_TRACE as 'on' | 'off' | 'retain-on-failure') || 'retain-on-failure',
  takeScreenshot: (process.env.TAKE_SCREENSHOT as 'on' | 'off' | 'on-failure') || 'on-failure',
  logLevel: process.env.LOG_LEVEL || 'info'
};

