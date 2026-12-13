<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HomeView from './views/HomeView.vue'
import ProjectsView from './views/ProjectsView.vue'
import ProjectView from './views/ProjectView.vue'
import PhotoView from './views/PhotoView.vue'
import TutorialsView from './views/TutorialsView.vue'
import projects from './data/projects.json'

const path = window.location.pathname.replace(/\/$/, '') || '/index.html'
const page = path.split('/').pop()?.replace(/\.html$/, '') ?? 'index'
const project = path.startsWith('/project/')
	? projects.find(project => project.slug === page)
	: undefined
</script>

<template>
	<SiteHeader :page="project ? 'projects' : page" :project="Boolean(project)" />
	<main>
		<ProjectView v-if="project" :project="project" />
		<ProjectsView v-else-if="page === 'projects'" />
		<PhotoView v-else-if="page === 'film-and-photo'" />
		<TutorialsView v-else-if="page === 'tutorials'" />
		<HomeView v-else />
	</main>
</template>
