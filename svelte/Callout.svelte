<script>
	import CornerMarks from './CornerMarks.svelte';
	/** Framed box for the one statement a page hinges on. */
	let { label = '', children, ...rest } = $props();
</script>

<div class="bp-callout" {...rest}>
	<CornerMarks />
	{#if label}<div class="label">{label}</div>{/if}
	<div class="text">{@render children?.()}</div>
</div>

<style>
	.bp-callout {
		position: relative;
		box-sizing: border-box;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		padding: 18px 20px;
	}
	.label {
		font: 500 11px var(--font-mono);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 8px;
	}
	.text {
		font: 500 18px/1.55 var(--font-sans);
		color: var(--ink);
	}
</style>
