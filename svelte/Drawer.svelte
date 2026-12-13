<script>
	import { tick } from 'svelte';

	/**
	 * Modal side panel, e.g. the mobile filter. `open` is bindable; `onclose` fires on close.
	 * `side`: 'left' | 'right' | 'bottom'. Esc, the close button or a click on the scrim closes it.
	 * Locks page scroll, traps focus, and returns focus to the element that opened it.
	 */
	let { open = $bindable(false), side = 'left', title = 'Menu', onclose = undefined, children } = $props();

	let panel = $state();
	const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

	function close() {
		open = false;
		onclose?.();
	}

	$effect(() => {
		if (!open) return;
		const opener = document.activeElement;
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		tick().then(() => (panel?.querySelector(FOCUSABLE) ?? panel)?.focus());
		return () => {
			document.body.style.overflow = prev;
			if (opener && opener.focus) opener.focus();
		};
	});

	/** @param {KeyboardEvent} e */
	function onkeydown(e) {
		if (!open) return;
		if (e.key === 'Escape') close();
		else if (e.key === 'Tab' && panel) {
			const f = [...panel.querySelectorAll(FOCUSABLE)];
			if (!f.length) return e.preventDefault();
			const first = f[0];
			const last = f[f.length - 1];
			if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	}
</script>

<svelte:window {onkeydown} />

{#if open}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="scrim" onclick={close}></div>
	<div class="panel {side}" role="dialog" aria-modal="true" aria-label={title} tabindex="-1" bind:this={panel}>
		<div class="bar">
			<span class="ttl">{title}</span>
			<button type="button" class="x" aria-label="Close" onclick={close}>✕</button>
		</div>
		<div class="body">{@render children?.()}</div>
	</div>
{/if}

<style>
	.scrim {
		position: fixed;
		inset: 0;
		z-index: 50;
		background: var(--overlay);
		animation: fade var(--duration-base) ease-out;
	}
	.panel {
		position: fixed;
		z-index: 51;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		background: var(--paper);
		border: 0 solid var(--ink);
		animation: slide var(--duration-panel) ease-out;
	}
	.panel:focus {
		outline: none;
	}
	.left,
	.right {
		top: 0;
		bottom: 0;
		width: min(360px, calc(100% - 48px));
	}
	.left {
		left: 0;
		border-right-width: var(--border-hair);
		--from: translateX(-100%);
	}
	.right {
		right: 0;
		border-left-width: var(--border-hair);
		--from: translateX(100%);
	}
	.bottom {
		left: 0;
		right: 0;
		bottom: 0;
		max-height: 85%;
		border-top-width: var(--border-hair);
		--from: translateY(100%);
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 10px 16px;
		background: var(--surface);
		border-bottom: var(--border-hair) solid var(--ink);
		font: 500 11px var(--font-mono);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
	.x {
		appearance: none;
		width: 28px;
		height: 28px;
		background: var(--surface);
		border: var(--border-hair) solid var(--ink);
		color: var(--ink);
		font: 500 13px var(--font-mono);
		cursor: pointer;
		transition:
			color var(--duration-fast),
			border-color var(--duration-fast);
	}
	.x:hover {
		color: var(--accent);
		border-color: var(--accent);
	}
	.x:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.body {
		flex: 1;
		overflow: auto;
		padding: 16px;
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	@keyframes slide {
		from {
			transform: var(--from);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.scrim,
		.panel {
			animation: none;
		}
		.x {
			transition: none;
		}
	}
</style>
