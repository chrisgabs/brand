<script>
	import { pageItems, pageText, pageName } from './pagination.js';

	/**
	 * Prev / next with numbered pages. `page` is 1-based and bindable; `pages` is the total.
	 * Real buttons, so Tab and Enter work; the current page has aria-current="page".
	 * `href` (optional) turns the numbers and arrows into links: (page) => url.
	 */
	let { page = $bindable(1), pages = 1, siblings = 1, label = 'Pagination', onchange = undefined, href = undefined, ...rest } = $props();
	const items = $derived(pageItems(page, pages, siblings));

	function go(p) {
		if (p < 1 || p > pages || p === page) return;
		page = p;
		onchange?.(p);
	}
</script>

{#snippet control(p, text, name, disabled, cur)}
	{#if href && !disabled}
		<a
			class="c"
			class:on={cur}
			href={href(p)}
			aria-label={name}
			aria-current={cur ? 'page' : undefined}
			onclick={() => go(p)}>{text}</a
		>
	{:else}
		<button
			type="button"
			class="c"
			class:on={cur}
			{disabled}
			aria-label={name}
			aria-current={cur ? 'page' : undefined}
			onclick={() => go(p)}>{text}</button
		>
	{/if}
{/snippet}

{#if pages > 1}
	<nav class="bp-pagination" aria-label={label} {...rest}>
		{@render control(page - 1, '←', 'Previous page', page <= 1, false)}
		{#each items as p, i (p ?? `gap-${i}`)}
			{#if p === null}
				<span class="gap" aria-hidden="true">…</span>
			{:else}
				{@render control(p, pageText(p), pageName(p), false, p === page)}
			{/if}
		{/each}
		{@render control(page + 1, '→', 'Next page', page >= pages, false)}
	</nav>
{/if}

<style>
	.bp-pagination {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		font: 500 12px var(--font-mono);
		letter-spacing: 0.06em;
	}
	.c {
		appearance: none;
		box-sizing: border-box;
		min-width: 36px;
		height: 36px;
		padding: 0 8px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		color: var(--ink);
		font: inherit;
		text-decoration: none;
		cursor: pointer;
		transition:
			color var(--duration-fast),
			border-color var(--duration-fast);
	}
	.c:hover:not(:disabled) {
		color: var(--accent);
		border-color: var(--accent);
	}
	.c.on {
		color: var(--accent);
		border-color: var(--accent);
		outline: 1px solid var(--accent);
		outline-offset: 1px;
	}
	.c:disabled {
		color: var(--muted);
		border-color: var(--line);
		cursor: not-allowed;
	}
	.c:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.gap {
		min-width: 24px;
		text-align: center;
		color: var(--muted);
	}
	@media (prefers-reduced-motion: reduce) {
		.c {
			transition: none;
		}
	}
</style>
