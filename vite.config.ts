import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages 项目页部署在子路径(如 /tbti/),由 CI 通过 DEPLOY_BASE 注入;本地开发保持 '/'
export default defineConfig({
  base: process.env.DEPLOY_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
