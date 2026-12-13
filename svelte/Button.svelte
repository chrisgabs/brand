<script>
	/**
	 * Bordered mono button or link-button.
	 * Pass `href` to render an <a>, otherwise a <button>.
	 */
	let { href = undefined, type = 'button', children, ...rest } = $props();
</script>

{#if href}
	<a class="bp-btn" {href} {...rest}>{@render children?.()}</a>
{:else}
	<button class="bp-btn" {type} {...rest}>{@render children?.()}</button>
{/if}

<style>
	.bp-btn {
		display: inline-block;
		box-sizing: border-box;
		font: 500 12px var(--font-mono);
		line-height: 16px;
		color: var(--ink);
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		border-radius: var(--radius-none);
		padding: 6px 10px;
		text-decoration: none;
		cursor: pointer;
		transition:
			color var(--duration-fast),
			border-color var(--duration-fast);
	}
	.bp-btn:hover {
		color: var(--accent);
		border-color: var(--accent);
	}
	.bp-btn:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	@media (pointer: coarse) {
		.bp-btn {
			padding: 8px 12px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bp-btn {
			transition: none;
		}
	}
</style>
