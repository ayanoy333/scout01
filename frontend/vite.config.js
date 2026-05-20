import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()], // Vueファイルを解析するプラグインを有効化
  server: {
    port: 5173, // フロントエンドの起動ポート
  },
});