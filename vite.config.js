import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [tailwindcss()],
    build: {
        rolldownOptions: {
            input: ['index.html', 'dashboard.html', 'products.html', 'orders.html', 'customers.html', 'settings.html', 'login.html', 'register.html'],
        },
    },
})
