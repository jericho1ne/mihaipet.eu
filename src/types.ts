export interface Project {
	slug: string
	title: string
	type: string
	subtitle: string
	tech: string
	detail: string
	button: string
	link: string
	media: {
		thumb: string
		images: string[]
		video: string[]
		embed?: string
	}
}
