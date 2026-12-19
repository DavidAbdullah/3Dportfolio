import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // If you are deploying to username.github.io/repo, 
  // ensure base matches your repository name exactly (with leading/trailing slashes)
  base: "/3Dportfolio/", 
})