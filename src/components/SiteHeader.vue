<script setup lang="ts">
defineProps<{ page: string; project: boolean }>()

const links = [
	{ page: 'index', href: '/index.html', label: 'Home' },
	{ page: 'projects', href: '/projects.html', label: 'Projects' },
	{ page: 'film-and-photo', href: '/film-and-photo.html', label: 'Film & Photo' },
]
</script>

<template>
	<header id="menu-bar">
		<nav class="nav navbar-default nav-masthead justify-content-center align-items-center" aria-label="Main navigation">
			<a v-if="project" class="nav-link active" href="/projects.html">&lt; Back</a>
			<template v-else>
				<a v-for="link in links" :key="link.page"
					class="nav-link" :class="{ active: page === link.page }"
					:aria-current="page === link.page ? 'page' : undefined"
					:href="link.href">{{ link.label }}</a>
			</template>
		</nav>
	</header>
</template>
