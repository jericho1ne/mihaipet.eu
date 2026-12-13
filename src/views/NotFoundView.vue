<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
	<section class="not-found-page">
		<h1>Page not found</h1>
		<p>The page you're looking for doesn't exist.</p>
		<RouterLink to="/" class="button">Go home</RouterLink>
	</section>
</template>
