<script setup lang="ts">
import ProjectCard from '../components/ProjectCard.vue'
import projects from '../data/projects.json'
</script>

<template>
	<section>
		<div class="jumbotron text-center">
			<h1 class="jumbotron-heading">Sample Projects</h1>
			<p>Specializing in single-page web apps, SEO (site ranking), E-commerce templates (Wordpress+WooCommerce, Shopify), Android and iOS mobile apps.<br><br></p>
		</div>
		<div class="container-fluid text-muted">
			<div class="row">
				<ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
			</div>
		</div>
		<div class="jumbotron text-center bottom">
			<p class="lead">Do you have a project that you'd like to launch?</p>
			<p><a href="mailto:hello@mihaipet.eu" class="btn btn-primary emoji" aria-label="Email" title="Email">✉️</a></p>
		</div>
	</section>
</template>
