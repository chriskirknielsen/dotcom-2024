class SideScroller extends HTMLElement {
	static register(registry) {
		if (!registry && 'customElements' in globalThis) {
			registry = globalThis.customElements;
		}

		registry?.define('side-scroller', this);
	}

	static css = `
		slot:not([name]) {
			display: block;
			inline-size: max-content;
		}

		slot[name="scroller"] {
			position: sticky;
			inset-inline: var(--_sidescroller-inset-inline, 0px);
	
			box-sizing: border-box;
			display: flex;
			block-size: calc(var(--_sidescroller-offset-block-calc, 0px) + var(--_sidescroller-block-size-calc));
			inline-size: calc(100% - 2 * var(--_sidescroller-inset-inline, 0px));
			margin-inline: auto;
			padding-block-start: var(--_sidescroller-offset-block-calc, 0px);
	
			background: var(--_sidescroller-track-color);
		}

		slot[name="scroller"]:not([hidden]) {
			background-clip: content-box !important;
		}

		slot[name="scroller"][hidden] {
			display: none !important;
		}
	`; // The background-clip is in another block because my CSS processor decides to split all the properties up and it messes it up...

	static svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M1.28 5.43 6.5 8.42a.5.5 0 0 0 .74-.56L6.52 5l.72-2.86a.5.5 0 0 0-.74-.56L1.28 4.57a.5.5 0 0 0 0 .86"/></svg>`;

	static createArrowButton = (label) => {
		return Object.assign(document.createElement('button'), {
			type: 'button',
			className: 'side-scroller-button',
			ariaLabel: label,
			slot: 'scroller',
			innerHTML: SideScroller.svg,
		});
	};

	constructor() {
		super();

		if (CSS.supports('scrollbar-width: none') === false) {
			// Don't register if the necessary CSS is not supported
			throw new DOMException('Unable to register SideScroller due to unsupported CSS `scrollbar-width: none`.', 'NotSupportedError');
		}

		// Define which appearance to use — Linux and Mac looks similar enough to group them together, Windows will get the arrows
		const osApperance = (this.getAttribute('os-appearance') || 'auto').toLowerCase();
		if (['mac', 'macintosh', 'macos', 'macosx', 'ios', 'iphone', 'pados', 'ipad', 'linux'].includes(osApperance)) {
			this._osAppearance = 'mac';
		} else if (['windows', 'win'].includes(osApperance)) {
			this._osAppearance = 'windows';
		} else {
			const platform = navigator.platform.toLowerCase();
			if (platform.includes('win') || navigator?.userAgentData?.platform === 'Windows') {
				this._osAppearance = 'windows';
			} else {
				this._osAppearance = 'mac';
			}
		}
		this.setAttribute('os-appearance', this._osAppearance); // Used as a CSS hook

		this.tabIndex = 0; // I think it's redundant for focusable scrollers but I don't trust all browsers
		this.shadow = this.attachShadow({ mode: 'open' });
		this.shadow.innerHTML = '<slot></slot><slot name="scroller"></slot>';

		if (this._osAppearance === 'windows') {
			this._arrowStart = SideScroller.createArrowButton('Scroll backward');
			this._arrowEnd = SideScroller.createArrowButton('Scroll forward');
		} else {
			this._arrowStart = '';
			this._arrowEnd = '';
		}

		this._slider = Object.assign(document.createElement('input'), {
			type: 'range',
			value: 0,
			step: 0.001,
			min: 0,
			max: 1,
			className: 'side-scroller-input',
			ariaLabel: 'Scroll progression', // Maybe this should be `ariaHidden: 'true'` instead?
			tabIndex: '-1', // Because the very small steps means arrow key changes are too slow compared to the real scroller
			slot: 'scroller',
		});
		this.append(this._arrowStart, this._slider, this._arrowEnd); // Added into the light DOM but pulled into the shadow DOM slot

		// We'll track the catch-all slot's size, ensuring it is displayed as block so it can be measured
		this._content = this.shadow.querySelector('slot:not([name]');
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(SideScroller.css);
		this.shadow.adoptedStyleSheets = [sheet];
	}

	connectedCallback() {
		this._handleOrientation(); // Adjust to account for orientation
		this._handleScroll(); // Set the scroll in case a refresh occurred and scroll wasn't set to the very start
		this._handleRatio(); // Calculate the ratio right away

		this.addEventListener('scroll', this._handleScroll);
		this.addEventListener('click', this._handleClick);
		this.addEventListener('keydown', this._handleKey);
		this.shadow.querySelector(`[name="scroller"]`).addEventListener('mouseenter', this._handleHover.bind(this));
		this.shadow.querySelector(`[name="scroller"]`).addEventListener('mouseleave', this._handleHover.bind(this));
		this._slider.addEventListener('input', this._handleSlide.bind(this));
		window.addEventListener('resize', this._handleRatio.bind(this)); // Needed for zoom changes
		// ^ Re-binding these so `this` maps to the component, not the original event target (i.e. the slider, the buttons, and the window)

		// Create an observer to update the ratio when the content size changes
		this._resizeObserver = new ResizeObserver((entries) => {
			for (const entry of entries) {
				if (entry.contentRect) {
					this._handleRatio();
				}
			}
		});
		this._resizeObserver.observe(this._content);
	}

	disconnectedCallback() {
		this.removeEventListener('scroll', this._handleScroll);
		this.removeEventListener('click', this._handleClick);
		this.removeEventListener('keydown', this._handleKey);
		this.shadow.querySelector(`[name="scroller"]`).removeEventListener('mouseenter', this._handleHover.bind(this));
		this.shadow.querySelector(`[name="scroller"]`).removeEventListener('mouseleave', this._handleHover.bind(this));
		this._slider.removeEventListener('input', this._handleSlide);
		window.removeEventListener('resize', this._handleRatio);
		this._resizeObserver.disconnect();
	}

	_scrollByStep(direction) {
		const delta = Math.round(document.documentElement.clientWidth * 0.075) * direction * this._scrollFactor;
		this[this._props.scrollStart] += delta;
	}

	_getOrientationProps() {
		const textDirection = this._computedStyles.direction;
		const writingMode = this._computedStyles.writingMode;
		this._scrollFactor = 1;
		if (writingMode.includes('horizontal')) {
			this._props = { scrollStart: 'scrollLeft', scrollSize: 'scrollWidth', size: 'clientWidth', keys: ['Left', 'Right'], arrowRotation: 0 };

			if (textDirection === 'rtl') {
				this._scrollFactor = -1;
				this._props.keys.reverse();
				this._props.arrowRotation = 180;
			}
		} else {
			this._props = { scrollStart: 'scrollTop', scrollSize: 'scrollHeight', size: 'clientHeight', keys: ['Up', 'Down'], arrowRotation: 90 };

			if (writingMode === 'sideways-lr') {
				this._scrollFactor = -1;
				this._props.keys.reverse();
			}
		}

		return this._props;
	}

	_handleOrientation() {
		this._computedStyles = window.getComputedStyle(this);
		const orientationProps = this._getOrientationProps();
		const arrowOrientation = orientationProps.arrowRotation * this._scrollFactor;
		this.style.setProperty('--_sidescroller-arrow-rotation', arrowOrientation.toString());
	}

	_handleScroll(e) {
		const progress = Math.max(0, Math.min(1, (this[this._props.scrollStart] * this._scrollFactor) / (this[this._props.scrollSize] - this[this._props.size])));
		this._slider.value = progress;
	}

	_handleClick(e) {
		const button = e?.target?.closest?.('.side-scroller-button');
		if (!button) {
			return;
		}
		const direction = button.nextElementSibling ? -1 : 1; // If it has a next sibling, it cannot be the first (= backward) element
		this._scrollByStep(direction);
	}

	_handleKey(e) {
		const slider = e?.target?.closest?.('.side-scroller-input');
		if (!slider) {
			return;
		}
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
			return;
		}
		if (e.code.startsWith('Arrow') === false) {
			return;
		}
		e.preventDefault();
		const orientationProps = this._getOrientationProps();
		const pressed = e.code.slice('Arrow'.length); // Get just Left/Right/Up/Down
		if (orientationProps.keys.includes(pressed) === false) {
			return;
		}
		const direction = (orientationProps.keys.indexOf(pressed) - 0.5) * 2; // Sorry it's "clever" code: ((0 or 1) - 0.5) * 2 -> (-0.5 or 0.5) * 2 -> -1 or 1
		this._scrollByStep(direction);
	}

	_handleSlide(e) {
		const progress = Math.max(0, Math.min(1, e.target.valueAsNumber || 0));
		this[this._props.scrollStart] = progress * (this[this._props.scrollSize] - this[this._props.size]) * this._scrollFactor;
	}

	_handleRatio(e) {
		const ratio = Math.max(0, Math.min(1, this[this._props.size] / this[this._props.scrollSize]));
		this.style.setProperty('--_sidescroller-ratio', ratio.toFixed(3));
		this.shadow.querySelector('slot[name="scroller"]').hidden = ratio >= 1; // Hide the scrollbar if there is no overflow
	}

	_handleHover(e) {
		this.classList.toggle('has-slot-hover', e.type === 'mouseenter');
	}
}

SideScroller.register();
