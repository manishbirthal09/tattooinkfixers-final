import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import sitemap from 'vite-plugin-sitemap'

// Apne saare routes yahan list karo
const routes = [
  '/',
  '/about',
  '/services',
  '/gallery',
  '/contact',
  // aur jo bhi pages hain
]

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sitemap({
      hostname: 'https://tattooinkfixers.com',
      dynamicRoutes: routes,
      // Optional: specific pages ko exclude karna ho toh
      // exclude: ['/admin'],
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
        assetFileNames: (assetInfo: { name?: string }) => {
          if (/\.(jpg|jpeg|png|webp|avif)$/i.test(assetInfo.name ?? '')) {
            return 'assets/images/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  assetsInclude: ['**/*.webp'],
})


// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'
// import path from 'path'
// import sitemap from 'vite-plugin-sitemap'
// export default defineConfig({
//   plugins: [react(),tailwindcss(), ],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   build: {
//     rollupOptions: {
//       output: {
//         manualChunks: (id) => {
//   if (id.includes('node_modules')) {
//     return 'vendor';
//   }
// },
//         assetFileNames: (assetInfo : { name?: string }) => {
//           // Keep image names meaningful for SEO
//           if (/\.(jpg|jpeg|png|webp|avif)$/i.test(assetInfo.name ?? '')) {
//             return 'assets/images/[name]-[hash][extname]';
//           }
//           return 'assets/[name]-[hash][extname]';
//         },
//       },
//     },
//     // Chunk size warning limit
//     chunkSizeWarningLimit: 1000,
//   },
//   // Image optimization hint
//   assetsInclude: ['**/*.webp', '**/*.webp', '**/*.webp'],
// })
