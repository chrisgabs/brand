<script module>
	let counter = 0;
</script>

<script>
	/**
	 * Mono tabs that switch panels in place.
	 * `tabs`: [{ id, label }]. `value` is the active id (bindable).
	 * `panel` is a snippet that receives the active id.
	 */
	let { tabs = [], value = $bindable(), label = 'Tabs', panel, ...rest } = $props();
	const uid = `bp-tabs-${++counter}`;
	const active = $derived(value ?? tabs[0]?.id);

	/** @param {KeyboardEvent} e */
	function onkeydown(e) {
		const i = tabs.findIndex((t) => t.id === active);
		let next = i;
		if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
		else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = tabs.length - 1;
		else return;
		e.preventDefault();
		value = tabs[next].id;
		document.getElementById(`${uid}-tab-${tabs[next].id}`)?.focus();
	}
</script>

<div class="bp-tabs" {...rest}>
	<div class="list" role="tablist" aria-label={label} {onkeydown}>
		{#each tabs as t (t.id)}
			<button
				type="button"
				role="tab"
				id="{uid}-tab-{t.id}"
				aria-selected={t.id === active}
				aria-controls="{uid}-panel-{t.id}"
				tabindex={t.id === active ? 0 : -1}
				class:on={t.id === active}
				onclick={() => (value = t.id)}
			>
				{t.label}
			</button>
		{/each}
	</div>
	{#if panel}
		<div
			role="tabpanel"
			id="{uid}-panel-{active}"
			aria-labelledby="{uid}-tab-{active}"
			tabindex="0"
		>
			{@render panel(active)}
		</div>
	{/if}
</div>

<style>
	.list {
		display: flex;
		border-bottom: var(--border-hair) solid var(--line);
		margin-bottom: 32px;
	}
	button {
		appearance: none;
		background: transparent;
		border: 0;
		border-bottom: var(--border-strong) solid transparent;
		margin: 0 20px -1px 0;
		padding: 10px 0;
		cursor: pointer;
		font: 500 12px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--muted);
	}
	button.on {
		color: var(--accent);
		border-bottom-color: var(--accent);
	}
	button:hover {
		color: var(--accent);
	}
	button:focus-visible,
	[role='tabpanel']:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
</style>
