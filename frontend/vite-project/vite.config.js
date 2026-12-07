import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwaindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwaindcss()],
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:3000",
                changeOrigin: true,
                secure: false
            }
        }
    }
})