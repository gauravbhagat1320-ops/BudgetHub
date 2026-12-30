import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import tw from '@tailwindcss/vite';import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({plugins:[react(),tw(),VitePWA({registerType:'prompt',
manifest:{name:'Finance',short_name:'Finance',id:'/',start_url:'/',scope:'/',display:'standalone',orientation:'any',theme_color:'#14213d',background_color:'#14213d',
icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]},
// app files only: no runtime caching, so no user data is stored by the service worker
workbox:{globPatterns:['**/*.{js,css,html,png,svg}'],navigateFallbackDenylist:[/^\/__\//],maximumFileSizeToCacheInBytes:4000000}})]})
