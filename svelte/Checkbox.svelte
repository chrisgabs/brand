<script>
	/** Square 16px checkbox with a label. `checked` is bindable. */
	let { checked = $bindable(false), label = '', children, ...rest } = $props();
</script>

<label class="bp-check">
	<input type="checkbox" bind:checked {...rest} />
	<span class="box" aria-hidden="true"><span class="dot"></span></span>
	<span class="text">{#if children}{@render children()}{:else}{label}{/if}</span>
</label>

<style>
	.bp-check {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		cursor: pointer;
		font: 400 14px var(--font-sans);
		color: var(--text);
	}
	input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
	}
	.box {
		width: 16px;
		height: 16px;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: var(--border-hair) solid var(--ink);
		background: var(--surface);
	}
	.dot {
		width: 6px;
		height: 6px;
		background: var(--on-accent);
		opacity: 0;
	}
	input:checked + .box {
		background: var(--accent);
	}
	input:checked + .box .dot {
		opacity: 1;
	}
	input:focus-visible + .box {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
</style>
