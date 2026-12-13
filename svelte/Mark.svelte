<script>
	/** The logo mark. `mono` draws it in currentColor only. */
	let { size = 48, mono = false, title = 'Christian Bayquen mark', ...rest } = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 48 48"
	width={size}
	height={size}
	role="img"
	aria-label={title}
	{...rest}
>
	<rect
		x="6.5"
		y="6.5"
		width="35"
		height="35"
		fill={mono ? 'none' : 'var(--surface)'}
		stroke={mono ? 'currentColor' : 'var(--ink)'}
	/>
	<g fill={mono ? 'none' : 'var(--paper)'} stroke={mono ? 'currentColor' : 'var(--ink)'}>
		<rect x="3.5" y="3.5" width="6" height="6" />
		<rect x="38.5" y="3.5" width="6" height="6" />
		<rect x="3.5" y="38.5" width="6" height="6" />
		<rect x="38.5" y="38.5" width="6" height="6" />
	</g>
	<rect x="19" y="19" width="10" height="10" fill={mono ? 'currentColor' : 'var(--accent)'} />
</svg>
