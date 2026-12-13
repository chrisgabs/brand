<script>
	/**
	 * Code listing with a language bar and Copy button.
	 * `code` is the raw text (used for copying and as the fallback body).
	 * `html` is optional pre-highlighted markup using spans with classes
	 * k (keyword), s (string), c (comment) and f (function name).
	 */
	let { code = '', lang = 'text', html = undefined, ...rest } = $props();
	let copied = $state(false);
	let timer;

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1500);
		} catch {
			copied = false;
		}
	}
</script>

<div class="bp-code" {...rest}>
	<div class="bar">
		<span>{lang}</span>
		<button type="button" onclick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
	</div>
	<pre><code>{#if html}{@html html}{:else}{code}{/if}</code></pre>
</div>

<style>
	.bp-code {
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		margin: 8px 0 26px;
	}
	.bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 10px;
		background: var(--paper);
		border-bottom: var(--border-hair) solid var(--ink);
		font: 500 11px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.bar button {
		appearance: none;
		background: transparent;
		border: 0;
		padding: 0;
		cursor: pointer;
		font: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		color: var(--muted);
	}
	.bar button:hover {
		color: var(--accent);
	}
	.bar button:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	pre {
		margin: 0;
		padding: 16px 18px;
		overflow-x: auto;
		font: 400 13px/1.7 var(--font-mono);
		color: var(--ink);
	}
	code {
		font: inherit;
	}
	pre :global(.k) {
		color: var(--accent);
	}
	pre :global(.s) {
		color: var(--code-string);
	}
	pre :global(.c) {
		color: var(--muted);
	}
	pre :global(.f) {
		font-weight: 500;
	}
</style>
