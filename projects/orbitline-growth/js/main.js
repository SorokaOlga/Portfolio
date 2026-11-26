document.addEventListener('DOMContentLoaded', () => {
	const burger = document.querySelector('.orb-burger');
	const mobileMenu = document.querySelector('.orb-mobile-menu');
	const mobilePanels = document.querySelectorAll('.orb-mobile-menu__screen');
	const langMenu = document.querySelector('.orb-lang-menu');
	const langMenuBtn = document.querySelector('.orb-lang-menu__btn');

	const setMenuState = (isOpen) => {
	if (!mobileMenu || !burger) return;
	mobileMenu.classList.toggle('orb-is-open', isOpen);
	mobileMenu.setAttribute('aria-hidden', String(!isOpen));
	burger.setAttribute('aria-expanded', String(isOpen));
	burger.classList.toggle('orb-is-active', isOpen);
	document.body.classList.toggle('orb-non-scroll', isOpen);
	if (isOpen) {
		setMobileScreen('root');
	}
};

	const setMobileScreen = (target) => {
	if (!mobilePanels.length) return;
	mobilePanels.forEach((panel) => {
		panel.classList.toggle('orb-is-active', panel.dataset.screen === target);
	});
};

	if (burger) {
		burger.addEventListener('click', () => {
			const isOpen = mobileMenu?.classList.contains('orb-is-open');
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
				setMobileScreen(nextBtn.dataset.next);
			}

			if (backBtn) {
				setMobileScreen(backBtn.dataset.back);
			}
		});
	}

	if (langMenu && langMenuBtn) {
		langMenuBtn.addEventListener('click', () => {
			const isOpen = langMenu.classList.toggle('orb-is-open');
			langMenuBtn.setAttribute('aria-expanded', String(isOpen));
		});

		document.addEventListener('click', (event) => {
			if (!langMenu.contains(event.target)) {
				langMenu.classList.remove('orb-is-open');
				langMenuBtn.setAttribute('aria-expanded', 'false');
			}
		});
	}

	const caseStudySlider = document.querySelector('.orb-caseStudy__slider');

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
			btn.classList.remove('orb-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		caseStudySlider.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-case-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.caseNav === 'next') {
				caseStudySwiper.slideNext();
			} else {
				caseStudySwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const insightsSection = document.querySelector('.orb-insights');
	const insightsSlider = insightsSection?.querySelector('.orb-insights__slider');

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
			btn.classList.remove('orb-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		insightsSection.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-insights-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.insightsNav === 'next') {
				insightsSwiper.slideNext();
			} else {
				insightsSwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const igCasesSection = document.querySelector('.orb-igCases');

	if (igCasesSection) {
		const igCasesInner = igCasesSection.querySelector('.orb-igCases__inner');
		const igCasesList = igCasesSection.querySelector('.orb-igCases__list');
		const igCaseItems = igCasesSection.querySelectorAll('.orb-igCases__item');
		const igCaseCards = igCasesSection.querySelectorAll('.orb-igCases__card');
		let igCaseAnimTimer = null;
		let igCaseAutoTimer = null;
		const igCaseDuration = 3200;
		const igCasesMq = window.matchMedia('(max-width: 1100px)');
		const igCaseOrder = Array.from(igCaseItems).map((item) => item.dataset.igCase);

		const setIgCaseActive = (target) => {
			if (!target) return;
			igCaseItems.forEach((item) => {
				item.classList.toggle('orb-is-active', item === target);
				item.classList.remove('orb-is-animating');
			});

			const key = target.dataset.igCase;
			igCaseCards.forEach((card) => {
				card.classList.toggle('orb-is-active', card.dataset.igCard === key);
				card.classList.remove('orb-is-animating');
			});

			if (igCasesMq.matches) {
				const activeCard = igCasesSection.querySelector(`.orb-igCases__card[data-ig-card="${key}"]`);
				if (activeCard) {
					target.insertAdjacentElement('afterend', activeCard);
				}
			} else if (igCasesInner && igCasesList) {
				const fragment = document.createDocumentFragment();
				igCaseOrder.forEach((caseKey) => {
					const card = igCasesSection.querySelector(`.orb-igCases__card[data-ig-card="${caseKey}"]`);
					if (card) fragment.appendChild(card);
				});
				igCasesInner.appendChild(fragment);
			}

			if (igCaseAnimTimer) {
				clearTimeout(igCaseAnimTimer);
				igCaseAnimTimer = null;
			}

			target.classList.add('orb-is-animating');
			const activeCard = igCasesSection.querySelector(`.orb-igCases__card[data-ig-card="${key}"]`);
			if (activeCard) activeCard.classList.add('orb-is-animating');
			igCaseAnimTimer = window.setTimeout(() => {
				target.classList.remove('orb-is-animating');
				if (activeCard) activeCard.classList.remove('orb-is-animating');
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
			const item = event.target.closest('.orb-igCases__item');
			if (!item || !igCasesSection.contains(item)) return;
			setIgCaseActive(item);
		});

		igCasesMq.addEventListener('change', () => {
			const activeItem = igCasesSection.querySelector('.orb-igCases__item.orb-is-active') || igCaseItems[0];
			if (activeItem) setIgCaseActive(activeItem);
		});

		const initial = igCasesSection.querySelector('.orb-igCases__item.orb-is-active') || igCaseItems[0];
		if (initial) setIgCaseActive(initial);
	}

	const marqueeSpeed = 120;
	const marqueeRoots = document.querySelectorAll('.orb-coreServices__slider');

	marqueeRoots.forEach((root) => {
		const track = root.querySelector('.orb-coreServices__slider-track');
		const group = root.querySelector('.orb-coreServices__slider-group');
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
			track.querySelectorAll('.orb-coreServices__slider-group--clone').forEach((n) => n.remove());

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
				clone.classList.add('orb-coreServices__slider-group--clone');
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
	const clientsRoots = document.querySelectorAll('.orb-clientsMarquee__slider');

	clientsRoots.forEach((root) => {
		const track = root.querySelector('.orb-clientsMarquee__track');
		const group = root.querySelector('.orb-clientsMarquee__group');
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
			track.querySelectorAll('.orb-clientsMarquee__group--clone').forEach((n) => n.remove());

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
				clone.classList.add('orb-clientsMarquee__group--clone');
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
	const testimonialSection = document.querySelector('.orb-testimonial');
	const testimonialSlider = testimonialSection?.querySelector('.orb-testimonial__slider');

	if (testimonialSection && testimonialSlider && typeof Swiper !== 'undefined') {
		const testimonialSwiper = new Swiper(testimonialSlider, {
			slidesPerView: 'auto',
			centeredSlides: true,
			spaceBetween: 24,
			initialSlide: 1,
			autoHeight: true,
			speed: 500,
			loop: true,
			watchOverflow: false,
			observer: true,
			observeParents: true,
			observeSlideChildren: true,
			watchSlidesProgress: true,
			grabCursor: true,
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
			},
		});

		const testimonialNavButtons = testimonialSection.querySelectorAll('[data-testimonial-nav]');
		testimonialNavButtons.forEach((btn) => {
			btn.classList.remove('orb-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		testimonialSection.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-testimonial-nav]');
			if (!navBtn) return;

			if (navBtn.dataset.testimonialNav === 'next') {
				testimonialSwiper.slideNext();
			} else {
				testimonialSwiper.slidePrev();
			}
		});

		// Buttons stay active always.
	}

	const teamSlider = document.querySelector('.orb-teamSlider__track');

	if (teamSlider && typeof Swiper !== 'undefined') {
		const teamSwiper = new Swiper(teamSlider, {
			slidesPerView: 1,
			spaceBetween: 16,
			loop: true,
			allowTouchMove: true,
			speed: 500,
			breakpoints: {
				729: {
					slidesPerView: 2,
					spaceBetween: 16,
				},
				1101: {
					slidesPerView: 4,
					spaceBetween: 16,
				},
			},
		});

		const teamNavButtons = document.querySelectorAll('[data-team-nav]');
		teamNavButtons.forEach((btn) => {
			btn.classList.remove('orb-is-disabled');
			btn.setAttribute('aria-disabled', 'false');
		});

		document.querySelector('.orb-teamSlider')?.addEventListener('click', (event) => {
			const navBtn = event.target.closest('[data-team-nav]');
			if (!navBtn) return;
			if (navBtn.dataset.teamNav === 'next') {
				teamSwiper.slideNext();
			} else {
				teamSwiper.slidePrev();
			}
		});
	}




	const faqItems = document.querySelectorAll('.orb-faq__item');

	faqItems.forEach((item) => {
		const btn = item.querySelector('.orb-faq__question');
		const answer = item.querySelector('.orb-faq__answer');
		if (!btn || !answer) return;

		btn.addEventListener('click', () => {
			const isOpen = !item.classList.contains('orb-is-open');

			faqItems.forEach((other) => {
				if (other === item) return;
				other.classList.remove('orb-is-open');
				const otherBtn = other.querySelector('.orb-faq__question');
				const otherAnswer = other.querySelector('.orb-faq__answer');
				if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
				if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
			});

			item.classList.toggle('orb-is-open', isOpen);
			btn.setAttribute('aria-expanded', String(isOpen));
			answer.setAttribute('aria-hidden', String(!isOpen));
		});
	});

	const bookCallModal = document.querySelector('[data-modal="book-call"]');
	const openBookCall = () => {
		if (!bookCallModal) return;
		bookCallModal.classList.add('orb-is-open');
		bookCallModal.setAttribute('aria-hidden', 'false');
		document.body.classList.add('orb-non-scroll');
	};

	const closeBookCall = () => {
		if (!bookCallModal) return;
		bookCallModal.classList.remove('orb-is-open');
		bookCallModal.setAttribute('aria-hidden', 'true');
		document.body.classList.remove('orb-non-scroll');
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
		if (event.key === 'Escape' && bookCallModal?.classList.contains('orb-is-open')) {
			closeBookCall();
		}
	});

	// Выпадающие блоки (toc / drop)
	document.querySelectorAll('.orb-tocDefault').forEach((trigger) => {
		trigger.addEventListener('click', () => {
			const drop = trigger.closest('.orb-drop');
			const dropContent = drop?.querySelector('.orb-optionsHolder');
			if (!drop || !dropContent) return;

			drop.classList.toggle('orb-active');
			dropContent.style.display = drop.classList.contains('orb-active') ? '' : 'none';
		});
	});

	document.querySelectorAll('.orb-drop').forEach((drop) => {
		const dropContent = drop.querySelector('.orb-optionsHolder');
		if (!dropContent) return;
		dropContent.style.display = drop.classList.contains('orb-active') ? '' : 'none';
	});
});
