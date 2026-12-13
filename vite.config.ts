import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		vue(),
		{
			name: 'cycling-archive',
			configureServer(server) {
				// Public directories do not resolve index.html automatically in dev.
				server.middlewares.use((request, response, next) => {
					if (request.url === '/cycling') {
						response.writeHead(302, { Location: '/cycling/' })
						response.end()
						return
					}
					if (request.url?.split('?')[0] === '/cycling/') {
						request.url = request.url.replace('/cycling/', '/cycling/index.html')
					}
					next()
				})
			},
		},
	],
})
