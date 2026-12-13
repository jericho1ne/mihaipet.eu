<script setup lang="ts">
import type { Project } from '../types'
import { RouterLink } from 'vue-router'

defineProps<{ project: Project }>()
</script>

<template>
	<article :id="project.slug" class="project-card">
		<component :is="project.link.startsWith('/') ? RouterLink : 'a'"
			class="project-card-media"
			:to="project.link.startsWith('/') ? project.link : undefined"
			:href="project.link.startsWith('/') ? undefined : project.link">
			<img :src="`/${project.media.thumb}`" :alt="project.title" loading="lazy">
		</component>
		<div class="project-card-body">
			<h2 class="project-card-title">{{ project.title }}</h2>
			<!-- Project copy is trusted, local content and includes links. -->
			<p v-html="project.subtitle"></p>
			<p class="project-card-tech">{{ project.tech }}</p>
			<component :is="project.link.startsWith('/') ? RouterLink : 'a'"
				:to="project.link.startsWith('/') ? project.link : undefined"
				:href="project.link.startsWith('/') ? undefined : project.link"
				class="button button-small">{{ project.button }}</component>
		</div>
	</article>
</template>
