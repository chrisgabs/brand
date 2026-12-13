<script>
	import CornerMarks from './CornerMarks.svelte';
	/**
	 * White 1px-bordered container. Border turns accent on hover.
	 * `corners` adds the four corner marks (hero cards only).
	 * `header` is an optional metadata bar snippet (mono, uppercase).
	 */
	let { corners = false, header = undefined, children, ...rest } = $props();
</script>

<article class="bp-card" {...rest}>
	{#if corners}<CornerMarks />{/if}
	{#if header}<div class="bar">{@render header()}</div>{/if}
	<div class="body">{@render children?.()}</div>
</article>

<style>
	.bp-card {
		position: relative;
		box-sizing: border-box;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		border-radius: var(--radius-none);
		color: var(--text);
		transition: border-color var(--duration-fast);
	}
	.bp-card:hover {
		border-color: var(--accent);
	}
	.bar {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 12px;
		border-bottom: var(--border-hair) solid var(--ink);
		font: 500 11px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.body {
		padding: 16px 18px;
	}
	@media (prefers-reduced-motion: reduce) {
		.bp-card {
			transition: none;
		}
	}
</style>
