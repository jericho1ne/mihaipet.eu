<script setup lang="ts">
import type { Project } from '../types'

defineProps<{ project: Project }>()
</script>

<template>
	<section :id="project.slug" class="jumbotron-sm text-center">
		<div class="container">
			<h1 class="jumbotron-heading cover-heading">{{ project.title }}</h1>
			<div class="text-muted">
				<h5 v-html="project.subtitle"></h5>
				<h5 v-if="project.detail" v-html="project.detail"></h5>
			</div>
			<hr>
			<h6>Tools used: {{ project.tech }}</h6>
		</div>
		<div v-if="project.media.embed" class="container text-center" v-html="project.media.embed"></div>
		<div class="container text-center">
			<div v-for="image in project.media.images" :key="image">
				<img class="img-fluid" :src="`/project/${image}`" :alt="`${project.title} screenshot`" loading="lazy">
			</div>
		</div>
	</section>
</template>
