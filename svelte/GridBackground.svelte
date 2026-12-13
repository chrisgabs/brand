<script>
	/** Paper background with the faint 32px engineer's grid. Page level only, never inside cards. */
	let { children, ...rest } = $props();
</script>

<div class="bp-grid" {...rest}>{@render children?.()}</div>

<style>
	.bp-grid {
		background-color: var(--paper);
		background-image:
			linear-gradient(var(--grid) 1px, transparent 1px),
			linear-gradient(90deg, var(--grid) 1px, transparent 1px);
		background-size: var(--layout-grid) var(--layout-grid);
		color: var(--ink);
		font-family: var(--font-sans);
	}
</style>
