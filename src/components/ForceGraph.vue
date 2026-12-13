<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { forceCenter, forceLink, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force'
import type { Simulation, SimulationLinkDatum, SimulationNodeDatum } from 'd3-force'
import graph from '../data/graph.json'

interface GraphNode extends SimulationNodeDatum {
	id: number
	name: string
	group: number
	size: number
	img?: string
}

interface GraphLink extends SimulationLinkDatum<GraphNode> {
	source: GraphNode
	target: GraphNode
	thickness: number
}

const svg = useTemplateRef<SVGSVGElement>('svg')
const width = shallowRef(960)
const height = 320
const nodes = shallowRef<GraphNode[]>([])
const links = shallowRef<GraphLink[]>([])
const colors = ['#1f77b4', '#ff7f0e', '#2ca02c']
let simulation: Simulation<GraphNode, GraphLink> | undefined
let observer: ResizeObserver | undefined
let resizeFrame: number | undefined
let dragging: GraphNode | undefined

function resize() {
	const nextWidth = svg.value?.getBoundingClientRect().width || 960
	if (nextWidth === width.value && simulation?.force('center')) return
	width.value = nextWidth
	simulation?.force('center', forceCenter(width.value / 2, height / 2))
	simulation?.force('x', forceX(width.value / 2).strength(0.08))
	simulation?.alpha(0.4).restart()
}

function drag(event: PointerEvent) {
	const element = svg.value
	if (!dragging || !element) return
	const point = new DOMPoint(event.clientX, event.clientY)
	const matrix = element.getScreenCTM()?.inverse()
	if (!matrix) return
	const position = point.matrixTransform(matrix)
	dragging.fx = position.x
	dragging.fy = position.y
}

function startDrag(event: PointerEvent, node: GraphNode) {
	if (event.button !== 0 || dragging) return
	dragging = node
	node.fx = node.x
	node.fy = node.y
	svg.value?.setPointerCapture(event.pointerId)
	simulation?.alphaTarget(0.3).restart()
	drag(event)
}

function endDrag() {
	if (!dragging) return
	dragging.fx = null
	dragging.fy = null
	dragging = undefined
	simulation?.alphaTarget(0)
}

onMounted(() => {
	const graphNodes: GraphNode[] = graph.nodes.map(node => ({ ...node }))
	const byId = new Map(graphNodes.map(node => [node.id, node]))
	const graphLinks: GraphLink[] = graph.links.map(link => {
		const source = byId.get(link.source)
		const target = byId.get(link.target)
		if (!source || !target) throw new Error('Graph link references an unknown node')
		return { ...link, source, target }
	})
	links.value = graphLinks
	simulation = forceSimulation(graphNodes)
		.force('link', forceLink<GraphNode, GraphLink>(graphLinks).distance(46))
		.force('charge', forceManyBody().strength(-1200))
		.force('y', forceY(height / 2).strength(0.21))
		.on('tick', () => { nodes.value = [...graphNodes] })
	resize()
	observer = new ResizeObserver(() => {
		if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame)
		resizeFrame = requestAnimationFrame(resize)
	})
	if (svg.value) observer.observe(svg.value)
})

onBeforeUnmount(() => {
	observer?.disconnect()
	if (resizeFrame !== undefined) cancelAnimationFrame(resizeFrame)
	simulation?.stop()
})
</script>

<template>
	<svg id="forcegraph" ref="svg" :viewBox="`0 0 ${width} ${height}`"
		role="img" aria-labelledby="graph-title graph-description"
		@pointermove="drag" @pointerup="endDrag" @pointercancel="endDrag" @lostpointercapture="endDrag">
		<title id="graph-title">Interests and skills</title>
		<desc id="graph-description">Front End, Back End, Databases, Film/Photo, UI/UX, DataViz, SEO, and Analytics.</desc>
		<g aria-hidden="true">
			<line v-for="(link, index) in links" :key="index" class="link"
				:x1="link.source.x" :y1="link.source.y" :x2="link.target.x" :y2="link.target.y"
				:stroke-width="Math.sqrt(link.thickness)" />
			<g v-for="node in nodes" :key="node.id" class="node"
				:transform="`translate(${node.x ?? 0}, ${node.y ?? 0})`" @pointerdown.prevent="startDrag($event, node)">
				<circle :r="node.size" :fill="colors[(node.group - 1) % colors.length]" />
				<text x="14" y="4">{{ node.name }}</text>
				<image v-if="node.img" :href="`/${node.img}`" width="36" height="36" />
			</g>
		</g>
	</svg>
</template>
