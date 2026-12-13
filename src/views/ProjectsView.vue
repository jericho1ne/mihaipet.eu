<script setup lang="ts">
import ProjectCard from '../components/ProjectCard.vue'
import projects from '../data/projects.json'
</script>

<template>
	<section class="projects-page">
		<header class="page-intro">
			<div class="page-content">
				<h1>Sample Projects</h1>
				<p>Specializing in single-page web apps, SEO (site ranking), E-commerce templates (Wordpress+WooCommerce, Shopify), Android and iOS mobile apps.</p>
			</div>
		</header>
		<div class="project-list">
			<ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
		</div>
		<footer class="page-callout">
			<p>Do you have a project that you'd like to launch?</p>
			<a href="mailto:hello@mihaipet.eu" class="button button-email" aria-label="Email" title="Email">✉️</a>
		</footer>
	</section>
</template>
