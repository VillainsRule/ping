import path from 'node:path'

import { defineConfig } from 'vite'

import tailwindcss from '@tailwindcss/vite'
import preact from '@preact/preset-vite'

export default defineConfig({
    plugins: [preact(), tailwindcss()],

    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src')
        }
    },

    build: {
        target: 'es2023',
        emptyOutDir: false,
        rolldownOptions: {
            input: `${path.join(import.meta.dirname, `index-${process.env.TAG}.html`)}`,
            output: {
                chunkFileNames: 'a/[hash].js',
                entryFileNames: 'a/[hash].js',
                assetFileNames: 'a/[hash][extname]'
            }
        },
        watch: process.argv.includes('--watch') ? { exclude: ['**/dist/**'] } : null
    }
})
