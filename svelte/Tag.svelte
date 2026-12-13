<script>
	/** Small mono chip for technologies and topics. */
	let { children, ...rest } = $props();
</script>

<span class="bp-tag" {...rest}>{@render children?.()}</span>

<style>
	.bp-tag {
		display: inline-block;
		font: 400 12px var(--font-mono);
		color: var(--text);
		background: var(--surface);
		border: var(--border-hair) solid var(--line);
		border-radius: var(--radius-none);
		padding: 3px 8px;
	}
</style>
