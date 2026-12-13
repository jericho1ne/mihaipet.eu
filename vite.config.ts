import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import pages from './src/data/pages.json' with { type: 'json' }
import projects from './src/data/projects.json' with { type: 'json' }

const entrypoints = [
	...pages.map(page => `${page.file}.html`),
	...projects.map(project => `project/${project.slug}.html`),
]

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
	appType: 'mpa',
	build: {
		rolldownOptions: {
			input: entrypoints.map(file => fileURLToPath(new URL(file, import.meta.url))),
		},
	},
})
