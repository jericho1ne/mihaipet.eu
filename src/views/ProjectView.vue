<script setup lang="ts">
import type { Project } from '../types'

defineProps<{ project: Project }>()
</script>

<template>
	<section :id="project.slug" class="project-detail">
		<div class="page-content">
			<h1>{{ project.title }}</h1>
			<div class="project-description">
				<p v-html="project.subtitle"></p>
				<p v-if="project.detail" v-html="project.detail"></p>
			</div>
			<hr>
			<p class="project-tools">Tools used: {{ project.tech }}</p>
		</div>
		<div v-if="project.media.embed" class="project-embed" v-html="project.media.embed"></div>
		<div v-if="project.media.images.length" class="project-gallery">
			<div v-for="image in project.media.images" :key="image">
				<img :src="`/project/${image}`" :alt="`${project.title} screenshot`" loading="lazy">
			</div>
		</div>
	</section>
</template>
