import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomeView from './views/HomeView.vue'
import ProjectsView from './views/ProjectsView.vue'
import ProjectView from './views/ProjectView.vue'
import PhotoView from './views/PhotoView.vue'
import TutorialsView from './views/TutorialsView.vue'
import NotFoundView from './views/NotFoundView.vue'
import pages from './data/pages.json'
import projects from './data/projects.json'

declare module 'vue-router' {
	interface RouteMeta {
		title?: string
		description?: string
		project?: boolean
	}
}

const views = {
	'/': HomeView,
	'/projects': ProjectsView,
	'/film-and-photo': PhotoView,
	'/tutorials': TutorialsView,
}

const routes: RouteRecordRaw[] = [
	...pages.map(page => ({
		path: page.path,
		component: views[page.path as keyof typeof views],
		meta: { title: page.title, description: page.description },
	})),
	...projects.map(project => ({
		path: `/project/${project.slug}`,
		component: ProjectView,
		props: { project },
		meta: {
			title: project.title,
			description: project.subtitle.replace(/<[^>]+>/g, ''),
			project: true,
		},
	})),
	{
		path: '/index.html',
		redirect: to => ({ path: '/', query: to.query, hash: to.hash }),
	},
	{
		path: '/:page(projects|film-and-photo|tutorials).html',
		redirect: to => ({ path: `/${to.params.page}`, query: to.query, hash: to.hash }),
	},
	{
		path: '/project/:slug.html',
		redirect: to => ({ path: `/project/${to.params.slug}`, query: to.query, hash: to.hash }),
	},
	{
		path: '/:pathMatch(.*)*',
		component: NotFoundView,
		meta: { title: 'Page not found — Mihai Peteu', description: 'The requested page could not be found.' },
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
	scrollBehavior(to, _from, savedPosition) {
		return savedPosition ?? (to.hash ? { el: to.hash } : { top: 0 })
	},
})

router.afterEach(to => {
	const title = to.meta.title ?? 'Mihai Peteu'
	const description = to.meta.description ?? ''
	const canonical = `https://mihaipet.eu${to.path}`
	document.title = title
	document.querySelector('meta[name="description"]')?.setAttribute('content', description)
	document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
	document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
	document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical)
	document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
})

export default router
