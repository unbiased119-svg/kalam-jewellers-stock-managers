import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'in.kalamjewellers.stockmanager',
  appName: 'KALAM JEWELLERS',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: { allowMixedContent: true }
};
export default config;
