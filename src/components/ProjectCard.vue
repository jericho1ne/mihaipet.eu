<script setup lang="ts">
import type { Project } from '../types'

defineProps<{ project: Project }>()
</script>

<template>
	<article :id="project.slug" class="card">
		<a :href="project.link">
			<img class="card-img-top" :src="`/${project.media.thumb}`" :alt="project.title" loading="lazy">
		</a>
		<div class="card-block">
			<h4 class="card-title">{{ project.title }}</h4>
			<!-- Project copy is trusted, local content and includes links. -->
			<p class="card-text" v-html="project.subtitle"></p>
			<p class="card-tech">{{ project.tech }}</p>
			<a :href="project.link" class="btn btn-primary-sm">{{ project.button }}</a>
		</div>
	</article>
</template>
