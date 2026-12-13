<script>
	/**
	 * Thin-line art that is invisible until a soft circle around the pointer reveals it.
	 * `art` is a snippet (an <svg>) anchored right; `children` is the content on top.
	 * The art layer covers the whole container so the circle never meets a hard edge.
	 */
	let { radius = 110, art, children, ...rest } = $props();
	let mx = $state(-999);
	let my = $state(-999);
	let box = $state();

	/** @param {PointerEvent} e */
	function move(e) {
		if (e.pointerType === 'touch' || !box) return;
		const r = box.getBoundingClientRect();
		mx = e.clientX - r.left;
		my = e.clientY - r.top;
	}
	function leave() {
		mx = -999;
		my = -999;
	}
</script>

<div class="bp-spot" bind:this={box} onpointermove={move} onpointerleave={leave} {...rest}>
	<div class="art" style:--mx="{mx}px" style:--my="{my}px" style:--r="{radius}px" aria-hidden="true">
		{#if art}{@render art()}{/if}
	</div>
	<div class="content">{@render children?.()}</div>
</div>

<style>
	.bp-spot {
		position: relative;
		isolation: isolate;
	}
	.art {
		position: absolute;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		opacity: 0.55;
		-webkit-mask-image: radial-gradient(
			circle var(--r) at var(--mx) var(--my),
			#000 0%,
			rgba(0, 0, 0, 0.55) 45%,
			transparent 100%
		);
		mask-image: radial-gradient(
			circle var(--r) at var(--mx) var(--my),
			#000 0%,
			rgba(0, 0, 0, 0.55) 45%,
			transparent 100%
		);
	}
	.art :global(svg) {
		position: absolute;
		right: 0;
		top: 0;
		height: 100%;
		width: auto;
		overflow: visible;
	}
	/* 760px is --bp-phone: custom properties cannot be used in media queries. */
	@media (max-width: 759px), (prefers-reduced-motion: reduce) {
		.art {
			display: none;
		}
	}
</style>
