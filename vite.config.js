import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const rootFile = (file) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
    base: '/',
    plugins: [tailwindcss()],
    build: {
        rollupOptions: {
            input: {
                main: rootFile('./index.html'),
                cuestionario: rootFile('./cuestionario.html'),
                googleVerification: rootFile('./googleca4ee28c05cbd6a7.html'),
            },
        },
    },
});
