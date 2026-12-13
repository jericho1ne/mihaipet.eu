<script setup lang="ts">
import ForceGraph from '../components/ForceGraph.vue'

const image = String(Math.floor(Math.random() * 27) + 1).padStart(2, '0')
const background = `/media/backgrounds/${image}.jpg`
</script>

<template>
<div class="overlay" aria-hidden="true"></div>
<div class="section">
<!-- <div class="main-wrapper"> -->
<div class="container main-wrapper bg-cover" :style="{ backgroundImage: `url(${background})` }">
	<div class="row">
		<ForceGraph />
	</div>

	<div class="row cover text-center">
		<div class="col-xs-12 col-sm-6">
			<h1 class="cover-heading">Hello.</h1>
			<p>
			Founder + Creative Director <a href="https://lowtidedigital.com/">Low Tide Digital</a>, a Los Angeles-based digital growth agency.
			Full stack developer, cyclist and <a href="https://findsomecoffee.com/">artisanal coffee</a> enthusiast.
			</p>
		</div>
		<div class="col-xs-12 col-sm-6">
			<div class="align-items-center justify-content-center">
				<ul class="profile-icons">
					<li>
						<a href="http://www.linkedin.com/in/mihaipeteu/" aria-label="LinkedIn" class="btn btn-sm btn-secondary">
							<svg class="svg-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
						</a>
					</li>
					<li>
						<a href="https://github.com/jericho1ne" aria-label="GitHub" class="btn btn-sm btn-secondary">
							<svg class="svg-icon" viewBox="0 0 16 16" version="1.1" aria-hidden="true"><path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path></svg>
						</a>
					</li>
					<li>
						<a href="/media/mihai-peteu-resume.pdf" aria-label="Download resume" class="btn btn-sm btn-secondary">
							<svg class="svg-icon" viewBox="0 0 12 16" version="1.1" aria-hidden="true"><path fill-rule="evenodd" d="M8.5 1H1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V4.5L8.5 1zM1 2h4a.68.68 0 0 0-.31.2 1.08 1.08 0 0 0-.23.47 4.22 4.22 0 0 0-.09 1.47c.06.609.173 1.211.34 1.8A21.78 21.78 0 0 1 3.6 8.6c-.5 1-.8 1.66-.91 1.84a7.16 7.16 0 0 0-.69.3 4.19 4.19 0 0 0-1 .64V2zm4.42 4.8a5.65 5.65 0 0 0 1.17 2.09c.275.237.595.417.94.53-.64.09-1.23.2-1.81.33a12.22 12.22 0 0 0-1.81.59c-.587.243.22-.44.61-1.25.365-.74.67-1.51.91-2.3l-.01.01zM11 14H1.5a.74.74 0 0 1-.17 0 2.12 2.12 0 0 0 .73-.44 10.14 10.14 0 0 0 1.78-2.38c.31-.13.58-.23.81-.31l.42-.14c.45-.13.94-.23 1.44-.33s1-.16 1.48-.2a8.65 8.65 0 0 0 1.39.53c.403.11.814.188 1.23.23h.38V14H11zm0-4.86a3.74 3.74 0 0 0-.64-.28 4.22 4.22 0 0 0-.75-.11c-.411.003-.822.03-1.23.08a3 3 0 0 1-1-.64 6.07 6.07 0 0 1-1.29-2.33c.111-.661.178-1.33.2-2 .02-.25.02-.5 0-.75a1.05 1.05 0 0 0-.2-.88.82.82 0 0 0-.61-.23H8l3 3v4.14z"></path></svg>
						</a>
					</li>
					<li>
						<a href="https://www.athlinks.com/athletes/150815525/results" aria-label="Athlinks race results" class="btn btn-sm btn-secondary">
							<svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="20 20 150 150"><title>Artboard 1</title><path d="M62.2409,152.64089c-6-6.5-12.2-17.8-4.3-34,0,0,4,39.7,35.3,38.6s48.1-25,48.1-52.8a48.15939,48.15939,0,0,0-4-18.1,28.95937,28.95937,0,0,1-16.5,25.5s30.9-42.6-7.8-71c0,0,6.2,16.3-4.9,21.6,0,0-2.9-36.9-43.7-39.1,0,0,26.1,23.5,5.4,57.7,0,0,1.8-24.7-21.8-23.7,0,0,11.7,10.6-1,24.3-15.7,16.8-12.7,37.8-9.8,44.5a54.55834,54.55834,0,0,0,25,26.5" style="fill:#fff"/></svg>
						</a>
					</li>
				</ul>
			</div>
		</div>

	</div>
</div>
</div>
</template>
