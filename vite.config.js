import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [preact()],

  // Base public path when served in development or production
  // Use the repository name for GitHub Pages, or './' for local/other deployments
  base: process.env.GITHUB_ACTIONS ? '/web-components-booking/' : './',

  // Assure JSON files can be imported
  assetsInclude: ['**/*.json'],

  // Build options
  build: {
    // Output directory
    outDir: 'dist',

    // Generate sourcemaps for production debugging
    sourcemap: true,

    // Minify using terser for better compression
    minify: 'terser',

    // Terser options for optimization
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug'], // Remove specific console methods
      },
    },

    // Chunk size warning limit (in kbs)
    chunkSizeWarningLimit: 500,

    // Rollup options
    rollupOptions: {
      output: {
        // Manual chunks for better code splitting
        manualChunks: {
          // Vendor chunks
          'preact-vendor': ['preact', 'preact/hooks', 'preact/compat'],
          'query-vendor': ['@tanstack/react-query'],
          'form-vendor': ['react-hook-form'],

          // Feature chunks - lazy loaded components
          'booking-form': ['src/components/BookingForm.jsx', 'src/components/FormField.jsx'],
          'slot-picker': ['src/components/SlotPicker.jsx', 'src/components/SlotGrid.jsx'],
        },

        // Asset file naming
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(assetInfo.name)) {
            return `assets/images/[name]-[hash][extname]`;
          } else if (/\.css$/i.test(assetInfo.name)) {
            return `assets/css/[name]-[hash][extname]`;
          } else if (/\.json$/i.test(assetInfo.name)) {
            return `assets/locales/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },

        // Chunk file naming
        chunkFileNames: 'assets/js/[name]-[hash].js',

        // Entry file naming
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },

    // Target browsers
    target: 'es2015',

    // Enable CSS code splitting
    cssCodeSplit: true,
  },

  // Server options for development
  server: {
    port: 5173,
    open: true, // Auto-open browser
    cors: true,
  },

  // Preview server options (for production build preview)
  preview: {
    port: 4173,
    open: true,
  },

  // Optimize dependencies
  optimizeDeps: {
    include: ['preact', 'preact/hooks', 'preact/compat'], // Add Preact dependencies
  },
});
