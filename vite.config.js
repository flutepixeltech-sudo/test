import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    logLevel: 'error',
    plugins: [
        react(),
    ],
    server: {
        proxy: {
            '/api-openai': {
                target: 'https://models.inference.ai.azure.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api-openai/, ''),
                headers: {
                    'Origin': 'https://models.inference.ai.azure.com'
                }
            }
        }
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});