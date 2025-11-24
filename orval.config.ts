import { defineConfig } from 'orval';
export default defineConfig({
  petstore: {
    output: {
      mode: 'single',
      target: './src/gen/petstore.ts',
      client: 'axios',
      mock: true, // モックも生成しておくと動作確認が楽です
    },
    input: {
      target: './openapi.yaml',
    },
  },
});