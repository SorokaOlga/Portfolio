document.addEventListener('DOMContentLoaded', () => {
	const burger = document.querySelector('.ar-burger');
	const mobileMenu = document.querySelector('.ar-mobile-menu');
	const mobilePanels = document.querySelectorAll('.ar-mobile-menu__screen');
	const langMenu = document.querySelector('.ar-lang-menu');
	const langMenuBtn = document.querySelector('.ar-lang-menu__btn');

	const setMenuState = (isOpen) => {
	if (!mobileMenu || !burger) return;
	mobileMenu.classList.toggle('ar-is-open', isOpen);
	mobileMenu.setAttribute('aria-hidden', String(!isOpen));
	burger.setAttribute('aria-expanded', String(isOpen));
	burger.classList.toggle('ar-is-active', isOpen);
	document.body.classList.toggle('ar-non-scroll', isOpen);
	if (isOpen) {
		setMobileScreen('root');
	}
};

	const setMobileScreen = (target) => {
	if (!mobilePanels.length) return;
	mobilePanels.forEach((panel) => {
		panel.classList.toggle('ar-is-active', panel.dataset.screen === target);
	});
};

	if (burger) {
		burger.addEventListener('click', () => {
			const isOpen = mobileMenu?.classList.contains('ar-is-open');
			setMenuState(!isOpen);
		});
	}

	if (mobileMenu) {
		mobileMenu.addEventListener('click', (event) => {
			if (event.target === mobileMenu) {
				setMenuState(false);
			}
		});

		mobileMenu.addEventListener('click', (event) => {
			const nextBtn = event.target.closest('[data-next]');
			const backBtn = event.target.closest('[data-back]');

			if (nextBtn) {
				setMobileScreen(nextBtn.dataset.ar-next);
			}

			if (backBtn) {
				setMobileScreen(backBtn.dataset.ar-back);
			}
		});
	}

	if (langMenu && langMenuBtn) {
		langMenuBtn.addEventListener('click', () => {
			const isOpen = langMenu.classList.toggle('ar-is-open');
			langMenuBtn.setAttribute('aria-expanded', String(isOpen));
		});

		document.addEventListener('click', (event) => {
			if (!langMenu.contains(event.target)) {
				langMenu.classList.remove('ar-is-open');
				langMenuBtn.setAttribute('aria-expanded', 'false');
			}
		});
	}

	const caseStudySlider = document.querySelector('.ar-caseStudy__slider');

	if (caseStudySlider && typeof Swiper !== 'undefined') {
		const caseStudySwiper = new Swiper(caseStudySlider, {
			slidesPerView: 1,
			autoHeight: true,
			speed: 500,
			loop: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
			},
		});

		const caseStudyNavButtons = caseStudySlider.querySelectorAll('[data-case-nav]');
		caseStudyNavButtons.forEach((btn) => {
			btn.classList.remove('ar-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		caseStudySlider.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-case-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.caseNav === 'ar-next') {
				caseStudySwiper.slideNext();
			} else {
				caseStudySwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const insightsSection = document.querySelector('.ar-insights');
	const insightsSlider = insightsSection?.querySelector('.ar-insights__slider');

	if (insightsSection && insightsSlider && typeof Swiper !== 'undefined') {
		const insightsSwiper = new Swiper(insightsSlider, {
			slidesPerView: 'auto',
			spaceBetween: 16,
			slidesOffsetBefore: 0,
			slidesOffsetAfter: 0,
			speed: 500,
			loop: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
			},
		});

		const insightsNavButtons = insightsSection.querySelectorAll('[data-insights-nav]');
		insightsNavButtons.forEach((btn) => {
			btn.classList.remove('ar-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		insightsSection.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-insights-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.insightsNav === 'ar-next') {
				insightsSwiper.slideNext();
			} else {
				insightsSwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const igCasesSection = document.querySelector('.ar-igResults');

	if (igCasesSection) {
		const igCasesInner = igCasesSection.querySelector('.ar-igResults__inner');
		const igCasesList = igCasesSection.querySelector('.ar-igResults__list');
		const igCaseItems = igCasesSection.querySelectorAll('.ar-igResults__item');
		const igCaseCards = igCasesSection.querySelectorAll('.ar-igResults__card');
		let igCaseAnimTimer = null;
		let igCaseAutoTimer = null;
		const igCaseDuration = 3200;
		const igCasesMq = window.matchMedia('(max-width: 1100px)');
		const igCaseOrder = Array.from(igCaseItems).map((item) => item.dataset.igCase);

		const setIgCaseActive = (target) => {
			if (!target) return;
			igCaseItems.forEach((item) => {
				item.classList.toggle('ar-is-active', item === target);
				item.classList.remove('ar-is-animating');
			});

			const key = target.dataset.igCase;
			igCaseCards.forEach((card) => {
				card.classList.toggle('ar-is-active', card.dataset.igCard === key);
				card.classList.remove('ar-is-animating');
			});

			if (igCasesMq.matches) {
				const activeCard = igCasesSection.querySelector(`.ar-igResults__card[data-ig-card="${key}"]`);
				if (activeCard) {
					target.insertAdjacentElement('afterend', activeCard);
				}
			} else if (igCasesInner && igCasesList) {
				const fragment = document.createDocumentFragment();
				igCaseOrder.forEach((caseKey) => {
					const card = igCasesSection.querySelector(`.ar-igResults__card[data-ig-card="${caseKey}"]`);
					if (card) fragment.appendChild(card);
				});
				igCasesInner.appendChild(fragment);
			}

			if (igCaseAnimTimer) {
				clearTimeout(igCaseAnimTimer);
				igCaseAnimTimer = null;
			}

			target.classList.add('ar-is-animating');
			const activeCard = igCasesSection.querySelector(`.ar-igResults__card[data-ig-card="${key}"]`);
			if (activeCard) activeCard.classList.add('ar-is-animating');
			igCaseAnimTimer = window.setTimeout(() => {
				target.classList.remove('ar-is-animating');
				if (activeCard) activeCard.classList.remove('ar-is-animating');
				igCaseAnimTimer = null;
			}, igCaseDuration);

			if (igCaseAutoTimer) {
				clearTimeout(igCaseAutoTimer);
				igCaseAutoTimer = null;
			}

			igCaseAutoTimer = window.setTimeout(() => {
				const currentIndex = Array.from(igCaseItems).indexOf(target);
				const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % igCaseItems.length;
				setIgCaseActive(igCaseItems[nextIndex]);
			}, igCaseDuration);
		};

		igCasesSection.addEventListener('click', (event) => {
			const item = event.target.closest('.ar-igResults__item');
			if (!item || !igCasesSection.contains(item)) return;
			setIgCaseActive(item);
		});

		igCasesMq.addEventListener('change', () => {
			const activeItem = igCasesSection.querySelector('.ar-igResults__item.ar-is-active') || igCaseItems[0];
			if (activeItem) setIgCaseActive(activeItem);
		});

		const initial = igCasesSection.querySelector('.ar-igResults__item.ar-is-active') || igCaseItems[0];
		if (initial) setIgCaseActive(initial);
	}

	const marqueeSpeed = 120;
	const marqueeRoots = document.querySelectorAll('.ar-coreServices__slider');

	marqueeRoots.forEach((root) => {
		const track = root.querySelector('.ar-coreServices__slider-track');
		const group = root.querySelector('.ar-coreServices__slider-group');
		if (!track || !group) return;

		let offset = 0;
		let lastTime = null;
		let baseWidth = 0;
		let lastViewportWidth = 0;
		let rafResize = null;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		const outerWidth = (el) => {
			const style = getComputedStyle(el);
			return el.offsetWidth
				+ (parseFloat(style.marginLeft) || 0)
				+ (parseFloat(style.marginRight) || 0);
		};

		const build = () => {
			track.querySelectorAll('.ar-coreServices__slider-group--clone').forEach((n) => n.remove());

			baseWidth = outerWidth(group) || 0;
			if (!baseWidth) {
				requestAnimationFrame(build);
				return;
			}

			const viewportWidth = root.offsetWidth || 0;
			lastViewportWidth = viewportWidth;

			let totalWidth = baseWidth;
			while (totalWidth < viewportWidth + baseWidth) {
				const clone = group.cloneNode(true);
				clone.classList.add('ar-coreServices__slider-group--clone');
				clone.setAttribute('aria-hidden', 'true');
				track.appendChild(clone);
				totalWidth += baseWidth;
			}

			offset = offset % baseWidth;
			track.style.transform = `translateX(${offset}px)`;
		};

		const animate = (time) => {
			if (prefersReduced.matches) return;
			if (!lastTime) lastTime = time;
			const delta = (time - lastTime) / 1000;
			lastTime = time;

			if (baseWidth) {
				offset -= marqueeSpeed * delta;
				if (offset <= -baseWidth) offset += baseWidth;
				track.style.transform = `translateX(${offset}px)`;
			}

			requestAnimationFrame(animate);
		};

		requestAnimationFrame(build);
		window.addEventListener('load', build);
		window.addEventListener('orientationchange', build);

		window.addEventListener('resize', () => {
			if (rafResize) cancelAnimationFrame(rafResize);
			rafResize = requestAnimationFrame(() => {
				const w = root.offsetWidth || 0;
				if (Math.abs(w - lastViewportWidth) >= 2) build();
			});
		});

		requestAnimationFrame(animate);
	});

	const clientsSpeed = 90;
	const clientsRoots = document.querySelectorAll('.ar-clientsMarquee__slider');

	clientsRoots.forEach((root) => {
		const track = root.querySelector('.ar-clientsMarquee__track');
		const group = root.querySelector('.ar-clientsMarquee__group');
		if (!track || !group) return;

		let offset = 0;
		let lastTime = null;
		let baseWidth = 0;
		let lastViewportWidth = 0;
		let rafResize = null;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		const outerWidth = (el) => {
			const style = getComputedStyle(el);
			return el.offsetWidth
				+ (parseFloat(style.marginLeft) || 0)
				+ (parseFloat(style.marginRight) || 0);
		};

		const build = () => {
			track.querySelectorAll('.ar-clientsMarquee__group--clone').forEach((n) => n.remove());

			baseWidth = outerWidth(group) || 0;
			if (!baseWidth) {
				requestAnimationFrame(build);
				return;
			}

			const viewportWidth = root.offsetWidth || 0;
			lastViewportWidth = viewportWidth;

			let totalWidth = baseWidth;
			while (totalWidth < viewportWidth + baseWidth) {
				const clone = group.cloneNode(true);
				clone.classList.add('ar-clientsMarquee__group--clone');
				clone.setAttribute('aria-hidden', 'true');
				track.appendChild(clone);
				totalWidth += baseWidth;
			}

			offset = offset % baseWidth;
			track.style.transform = `translateX(${offset}px)`;
		};

		const animate = (time) => {
			if (prefersReduced.matches) return;
			if (!lastTime) lastTime = time;
			const delta = (time - lastTime) / 1000;
			lastTime = time;

			if (baseWidth) {
				offset -= clientsSpeed * delta;
				if (offset <= -baseWidth) offset += baseWidth;
				track.style.transform = `translateX(${offset}px)`;
			}

			requestAnimationFrame(animate);
		};

		requestAnimationFrame(build);
		window.addEventListener('load', build);
		window.addEventListener('orientationchange', build);

		window.addEventListener('resize', () => {
			if (rafResize) cancelAnimationFrame(rafResize);
			rafResize = requestAnimationFrame(() => {
				const w = root.offsetWidth || 0;
				if (Math.abs(w - lastViewportWidth) >= 2) build();
			});
		});

		requestAnimationFrame(animate);
	});
	const testimonialSection = document.querySelector('.ar-testimonial');
	const testimonialSlider = testimonialSection?.querySelector('.ar-testimonial__slider');

	if (testimonialSection && testimonialSlider && typeof Swiper !== 'undefined') {
		const testimonialSwiper = new Swiper(testimonialSlider, {
			slidesPerView: 1,
			autoHeight: true,
			speed: 500,
			loop: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
			},
		});

		const testimonialNavButtons = testimonialSection.querySelectorAll('[data-testimonial-nav]');
		testimonialNavButtons.forEach((btn) => {
			btn.classList.remove('ar-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		testimonialSection.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-testimonial-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.testimonialNav === 'ar-next') {
				testimonialSwiper.slideNext();
			} else {
				testimonialSwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const faqItems = document.querySelectorAll('.ar-faq__item');

	faqItems.forEach((item) => {
		const btn = item.querySelector('.ar-faq__question');
		const answer = item.querySelector('.ar-faq__answer');
		if (!btn || !answer) return;

		item.addEventListener('click', (event) => {
			if (!event.target.closest('.ar-faq__question') && !event.target.closest('.ar-faq__answer')) {
				return;
			}
			const isOpen = !item.classList.contains('ar-is-open');

			faqItems.forEach((other) => {
				if (other === item) return;
				other.classList.remove('ar-is-open');
				const otherBtn = other.querySelector('.ar-faq__question');
				const otherAnswer = other.querySelector('.ar-faq__answer');
				if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
				if (otherAnswer) {
					otherAnswer.setAttribute('aria-hidden', 'true');
					otherAnswer.style.maxHeight = '0px';
				}
				const otherIcon = otherBtn?.querySelector('.ar-faq__icon');
				if (otherIcon) otherIcon.textContent = '+';
			});

			item.classList.toggle('ar-is-open', isOpen);
			btn.setAttribute('aria-expanded', String(isOpen));
			answer.setAttribute('aria-hidden', String(!isOpen));
			answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';

			const icon = btn.querySelector('.ar-faq__icon');
			if (icon) {
				icon.textContent = isOpen ? '–' : '+';
			}
		});
	});

	const bookCallModal = document.querySelector('[data-modal="book-call"]');
	const openBookCall = () => {
		if (!bookCallModal) return;
		bookCallModal.classList.add('ar-is-open');
		bookCallModal.setAttribute('aria-hidden', 'false');
		document.body.classList.add('ar-non-scroll');
	};

	const closeBookCall = () => {
		if (!bookCallModal) return;
		bookCallModal.classList.remove('ar-is-open');
		bookCallModal.setAttribute('aria-hidden', 'true');
		document.body.classList.remove('ar-non-scroll');
	};

	document.addEventListener('click', (event) => {
		const openBtn = event.target.closest('[data-modal-open="book-call"]');
		if (openBtn) {
			event.preventDefault();
			openBookCall();
			return;
		}

		if (!bookCallModal) return;
		const closeBtn = event.target.closest('[data-modal-close]');
		if (closeBtn && bookCallModal.contains(closeBtn)) {
			event.preventDefault();
			closeBookCall();
		}
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && bookCallModal?.classList.contains('ar-is-open')) {
			closeBookCall();
		}
	});

	// Выпадающие блоки (toc / drop)
	document.querySelectorAll('.ar-tocDefault').forEach((trigger) => {
		trigger.addEventListener('click', () => {
			const drop = trigger.closest('.ar-drop');
			const dropContent = drop?.querySelector('.ar-optionsHolder');
			if (!drop || !dropContent) return;

			drop.classList.toggle('ar-active');
			dropContent.style.display = drop.classList.contains('ar-active') ? '' : 'none';
		});
	});

	document.querySelectorAll('.ar-drop').forEach((drop) => {
		const dropContent = drop.querySelector('.ar-optionsHolder');
		if (!dropContent) return;
		dropContent.style.display = drop.classList.contains('ar-active') ? '' : 'none';
	});
});
