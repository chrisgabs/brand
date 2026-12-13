<script>
	import { tick } from 'svelte';
	import CornerMarks from './CornerMarks.svelte';

	/**
	 * Dialog that enlarges an image and moves through a set.
	 * images: [{ src, alt? }]. `open` and `index` are bindable. `onclose` fires on close.
	 * Esc, the close button or a click on the dark area closes it; arrows and the strip navigate (wraps).
	 * Locks page scroll, traps focus, and returns focus to the element that opened it.
	 */
	let {
		open = $bindable(false),
		index = $bindable(0),
		images = [],
		title = '',
		onclose = undefined
	} = $props();

	let panel = $state();
	let opener = null;
	let startX = null;
	const count = $derived(images.length);
	const current = $derived(images[index]);
	const counter = $derived(`${String(index + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`);

	function go(delta) {
		if (!count) return;
		index = (index + delta + count) % count;
	}
	function close() {
		open = false;
		onclose?.();
	}

	$effect(() => {
		if (!open) return;
		opener = document.activeElement;
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		tick().then(() => panel?.querySelector('[data-close]')?.focus());
		return () => {
			document.body.style.overflow = prev;
			if (opener && opener.focus) opener.focus();
		};
	});

	// Preload the neighbours.
	$effect(() => {
		if (!open) return;
		for (const d of [-1, 1]) {
			const img = images[(index + d + count) % count];
			if (img?.src) new Image().src = img.src;
		}
	});

	/** @param {KeyboardEvent} e */
	function onkeydown(e) {
		if (!open) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'ArrowRight') go(1);
		else if (e.key === 'ArrowLeft') go(-1);
		else if (e.key === 'Tab' && panel) {
			const f = [...panel.querySelectorAll('button')].filter((b) => !b.disabled);
			if (!f.length) return;
			const first = f[0];
			const last = f[f.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	}
	function down(e) {
		startX = e.clientX;
	}
	function up(e) {
		if (startX == null) return;
		const dx = e.clientX - startX;
		startX = null;
		if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
	}
</script>

<svelte:window {onkeydown} />

{#if open}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="overlay" onclick={close}>
		<div
			class="panel"
			role="dialog"
			aria-modal="true"
			aria-label={title ? `Image viewer: ${title}` : 'Image viewer'}
			bind:this={panel}
			onclick={(e) => e.stopPropagation()}
		>
			<CornerMarks />
			<div class="bar">
				<span class="ttl"><span class="count">{counter}</span>{title ? ` · ${title}` : ''}</span>
				<button type="button" class="x" data-close aria-label="Close" onclick={close}>✕</button>
			</div>
			<div class="stage">
				<button type="button" class="nav" aria-label="Previous image" onclick={() => go(-1)}>←</button>
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div class="frame" onpointerdown={down} onpointerup={up}>
					{#if current?.src}
						<img src={current.src} alt={current.alt ?? ''} draggable="false" />
					{:else}
						<span class="ph">image {index + 1}</span>
					{/if}
				</div>
				<button type="button" class="nav" aria-label="Next image" onclick={() => go(1)}>→</button>
			</div>
			<div class="strip">
				{#each images as im, i (i)}
					<button
						type="button"
						class="th"
						class:on={i === index}
						aria-label="Show image {i + 1}"
						aria-current={i === index ? 'true' : undefined}
						onclick={() => (index = i)}
					>
						{#if im.src}<img src={im.src} alt="" />{:else}{i + 1}{/if}
					</button>
				{/each}
			</div>
			<div class="hint"><span>← → to navigate</span><span>Esc to close</span></div>
		</div>
	</div>
{/if}

<style>
	.overlay {
		position: fixed;
		inset: 0;
		z-index: 50;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--overlay);
		animation: fade var(--duration-base) ease-out;
	}
	.panel {
		position: relative;
		box-sizing: border-box;
		width: min(920px, calc(100% - 80px));
		max-height: calc(100% - 64px);
		overflow: auto;
		background: var(--paper);
		border: var(--border-hair) solid var(--ink);
		animation: rise var(--duration-panel) ease-out;
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 10px 12px;
		background: var(--surface);
		border-bottom: var(--border-hair) solid var(--ink);
		font: 500 11px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.ttl {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.count {
		color: var(--accent);
	}
	.x,
	.nav {
		appearance: none;
		flex: none;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		color: var(--ink);
		font: 500 14px var(--font-mono);
		cursor: pointer;
		transition:
			color var(--duration-fast),
			border-color var(--duration-fast);
	}
	.x {
		width: 28px;
		height: 28px;
		font-size: 13px;
	}
	.nav {
		width: 40px;
		height: 40px;
	}
	.x:hover,
	.nav:hover {
		color: var(--accent);
		border-color: var(--accent);
	}
	button:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.stage {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 20px 20px 0;
	}
	.frame {
		flex: 1;
		min-width: 0;
		aspect-ratio: 16 / 10;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--wash);
		border: var(--border-hair) solid var(--line);
		touch-action: pan-y;
	}
	.frame img {
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
		display: block;
		user-select: none;
	}
	.ph {
		font: 400 13px var(--font-mono);
		color: var(--muted);
	}
	.strip {
		display: flex;
		gap: 8px;
		padding: 14px 20px 8px;
		overflow-x: auto;
	}
	.th {
		appearance: none;
		flex: 0 0 96px;
		aspect-ratio: 16 / 10;
		padding: 0;
		cursor: pointer;
		background: var(--wash);
		border: var(--border-hair) solid var(--line);
		font: 400 10px var(--font-mono);
		color: var(--muted);
		opacity: 0.6;
		overflow: hidden;
	}
	.th img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.th.on {
		opacity: 1;
		border-color: var(--accent);
		outline: 1px solid var(--accent);
		outline-offset: 1px;
	}
	.hint {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding: 0 20px 14px;
		font: 400 11px var(--font-mono);
		color: var(--muted);
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(8px) scale(0.985);
		}
	}
	@media (max-width: 759px) {
		.panel {
			width: calc(100% - 24px);
			max-height: calc(100% - 24px);
		}
		.stage {
			flex-wrap: wrap;
			padding: 12px 12px 0;
		}
		.frame {
			order: -1;
			flex: 1 1 100%;
			aspect-ratio: 4 / 3;
		}
		.nav {
			flex: 1;
		}
		.strip {
			padding: 12px;
		}
		.th {
			flex-basis: 64px;
		}
		.hint {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.overlay,
		.panel {
			animation: none;
		}
		.x,
		.nav {
			transition: none;
		}
	}
</style>
