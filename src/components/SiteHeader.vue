<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const links = [
	{ href: '/', label: 'Home' },
	{ href: '/projects', label: 'Projects' },
	{ href: '/film-and-photo', label: 'Film & Photo' },
]
</script>

<template>
	<header class="site-header">
		<nav class="site-nav" aria-label="Main navigation">
			<RouterLink v-if="route.meta.project" class="site-nav-link" to="/projects">&lt; Back</RouterLink>
			<template v-else>
				<RouterLink v-for="link in links" :key="link.href"
					class="site-nav-link" exact-active-class="is-active"
					:to="link.href">{{ link.label }}</RouterLink>
			</template>
		</nav>
	</header>
</template>
