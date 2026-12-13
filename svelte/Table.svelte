<script>
	/**
	 * Wrapper that styles a plain <table> inside it: put <thead>, <tbody> as children.
	 * Scrolls sideways on small screens.
	 */
	let { children, ...rest } = $props();
</script>

<div class="bp-table" {...rest}>
	<table>{@render children?.()}</table>
</div>

<style>
	.bp-table {
		overflow-x: auto;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
	}
	table {
		border-collapse: collapse;
		width: 100%;
		min-width: 480px;
	}
	.bp-table :global(th) {
		font: 500 11px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		text-align: left;
		padding: 9px 12px;
		color: var(--ink);
		background: var(--paper);
		border-bottom: var(--border-hair) solid var(--ink);
	}
	.bp-table :global(td) {
		font: 400 15px/1.5 var(--font-sans);
		color: var(--text);
		padding: 9px 12px;
		vertical-align: top;
		border-bottom: var(--border-hair) solid var(--line);
	}
	.bp-table :global(td:first-child) {
		font: 500 13px var(--font-mono);
		color: var(--ink);
	}
	.bp-table :global(tr:last-child td) {
		border-bottom: 0;
	}
</style>
