<script>
	import CornerMarks from './CornerMarks.svelte';
	import { avatarGrid, seedFor, EYES } from './avatar.js';

	/**
	 * Pixel avatar seeded from a name. Builds in, glows near the pointer, irises follow the
	 * pointer, click regenerates (when `interactive`). `salt` picks a different starting avatar.
	 */
	let { name = 'Christian Bayquen', salt = 0, size = 196, interactive = true, ...rest } = $props();

	let override = $state(null);
	let built = $state(false);
	let hover = $state([-9, -9]);
	let wrap = $state();
	let iris = $state([
		[0, 0],
		[0, 0]
	]);
	let reduced = $state(false);

	const seed = $derived(override ?? seedFor(name, salt));
	const grid = $derived(avatarGrid(seed));

	$effect(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		built = reduced;
		if (reduced) return;
		const t = setTimeout(() => (built = true), 60);
		return () => clearTimeout(t);
	});

	function regenerate() {
		if (!interactive) return;
		override = Math.floor(Math.random() * 4294967296);
		if (reduced) return;
		built = false;
		setTimeout(() => (built = true), 60);
	}

	/** @param {PointerEvent} e */
	function track(e) {
		if (reduced || !wrap) return;
		iris = EYES.map(([row, col]) => {
			const cell = wrap.querySelector(`[data-cell="${row}-${col}"]`);
			if (!cell) return [0, 0];
			const r = cell.getBoundingClientRect();
			const dx = e.clientX - (r.left + r.width / 2);
			const dy = e.clientY - (r.top + r.height / 2);
			const len = Math.hypot(dx, dy) || 1;
			const k = Math.min(1, len / 120) * r.width * 0.5;
			return [(dx / len) * k, (dy / len) * k];
		});
	}

	const delay = (x, y) => (reduced ? 0 : Math.round(Math.hypot(x - 3, y - 3) * 45));
	const near = (x, y) => Math.hypot(x - hover[1], y - hover[0]) <= 1.6;
</script>

<svelte:window onpointermove={track} />

<div class="frame" style:width="{size}px" style:height="{size}px" {...rest}>
	<CornerMarks />
	<button
		type="button"
		class="box"
		bind:this={wrap}
		title={interactive ? 'Click to regenerate' : undefined}
		aria-label={interactive
			? `Pixel avatar for ${name}. Click to generate a new one.`
			: `Pixel avatar for ${name}`}
		disabled={!interactive}
		onclick={regenerate}
		onpointerleave={() => (hover = [-9, -9])}
	>
		<span class="cells">
			{#each grid as row, y (y)}
				{#each row as on, x (x)}
					{@const eye = EYES.findIndex(([r, c]) => r === y && c === x)}
					<span
						class="cell"
						class:on
						class:glow={on && near(x, y)}
						data-cell="{y}-{x}"
						style:opacity={on ? (built ? 1 : 0) : 1}
						style:transform="scale({on ? (built ? (near(x, y) ? 1.12 : 1) : 0.3) : 1})"
						style:transition-delay="{delay(x, y)}ms"
						onpointerenter={() => (hover = [y, x])}
						role="presentation"
					>
						{#if eye >= 0}
							<span
								class="iris"
								style:opacity={built ? 0.6 : 0}
								style:transform="translate({iris[eye][0].toFixed(1)}px, {iris[eye][1].toFixed(1)}px)"
							></span>
						{/if}
					</span>
				{/each}
			{/each}
		</span>
	</button>
</div>

<style>
	.frame {
		position: relative;
		box-sizing: border-box;
	}
	.box {
		display: block;
		width: 100%;
		height: 100%;
		padding: 10px;
		margin: 0;
		box-sizing: border-box;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		cursor: pointer;
	}
	.box:disabled {
		cursor: default;
	}
	.box:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.cells {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 3px;
		width: 100%;
		height: 100%;
	}
	.cell {
		position: relative;
		display: block;
		aspect-ratio: 1 / 1;
		transition:
			opacity var(--duration-reveal) ease,
			transform var(--duration-reveal) ease,
			box-shadow var(--duration-base) ease;
	}
	.cell.on {
		background: var(--accent);
	}
	.cell.glow {
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 28%, transparent);
	}
	.iris {
		position: absolute;
		left: 25%;
		top: 25%;
		width: 50%;
		height: 50%;
		background: var(--iris);
		transition: opacity var(--duration-reveal) ease 0.6s;
	}
	@media (prefers-reduced-motion: reduce) {
		.cell,
		.iris {
			transition: none;
		}
	}
</style>
