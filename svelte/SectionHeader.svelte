<script>
	/** Numbered label that opens a section: [01] ABOUT ———— */
	let { number = '', label = '', level = 2, ...rest } = $props();
	const num = $derived(number === '' ? '' : `[${String(number).padStart(2, '0')}]`);
</script>

<div class="bp-section" {...rest}>
	{#if num}<span class="num">{num}</span>{/if}
	<span class="label" role="heading" aria-level={level}>{label}</span>
	<span class="rule"></span>
</div>

<style>
	.bp-section {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-bottom: 24px;
		font: 500 12px var(--font-mono);
	}
	.num {
		color: var(--accent);
	}
	.label {
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.rule {
		flex: 1;
		height: 1px;
		background: var(--line);
	}
</style>
