import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const __dirname = dirname(fileURLToPath(import.meta.url));


export default defineConfig({
    build: {
        target: "es2015",
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'pages/index.html'),
                panel: resolve(__dirname, 'pages/panel.html')
            }
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                silenceDeprecations: [
                    'import',
                    'mixed-decls',
                    'color-functions',
                    'global-builtin'
                ]
            }
        }
    }
})