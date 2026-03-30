import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import commonjs from 'vite-plugin-commonjs';
import path from 'path';

export default defineConfig({
    plugins: [react(), commonjs()],
    assetsInclude: ['**/*.xlsx'],
    resolve: {
        alias: {
            '@src': path.resolve(__dirname, 'src'),
            '@assets': path.resolve(__dirname, 'src/assets'),
            '@components': path.resolve(__dirname, 'src/@core/components'),
            '@layouts': path.resolve(__dirname, 'src/@core/layouts'),
            '@store': path.resolve(__dirname, 'src/redux'),
            '@styles': path.resolve(__dirname, 'src/@core/scss'),
            '@configs': path.resolve(__dirname, 'src/configs'),
            '@utils': path.resolve(__dirname, 'src/utility/Utils'),
            '@hooks': path.resolve(__dirname, 'src/utility/hooks'),
            '@service': path.resolve(__dirname, 'src/service'),
            '@imgAssets': path.resolve(__dirname, 'src/assets/images'),
            '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap'),
            '~flatpickr': path.resolve(__dirname, 'node_modules/flatpickr'),
            '~react-toastify': path.resolve(__dirname, 'node_modules/react-toastify')
        }
    },
    build: {
        outDir: 'build',
        emptyOutDir: true
    },
    css: {
        preprocessorOptions: {
            sass: {
                includePaths: ['node_modules', 'src/assets']
            }
        },
        postcss: {
            plugins: [require('postcss-rtlcss')()]
        }
    },
    server: {
        host: '0.0.0.0',
        port: 3000,
        open: true
    }
});
