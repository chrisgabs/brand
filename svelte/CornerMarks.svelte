<!-- Four 7px corner squares. Put inside a position: relative frame. -->
<span class="cn tl" aria-hidden="true"></span>
<span class="cn tr" aria-hidden="true"></span>
<span class="cn bl" aria-hidden="true"></span>
<span class="cn br" aria-hidden="true"></span>

<style>
	.cn {
		position: absolute;
		width: var(--layout-mark);
		height: var(--layout-mark);
		box-sizing: border-box;
		background: var(--paper);
		border: var(--border-hair) solid var(--ink);
		pointer-events: none;
	}
	.tl {
		left: -4px;
		top: -4px;
	}
	.tr {
		right: -4px;
		top: -4px;
	}
	.bl {
		left: -4px;
		bottom: -4px;
	}
	.br {
		right: -4px;
		bottom: -4px;
	}
</style>
