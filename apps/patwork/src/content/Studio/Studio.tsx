import { useEffect, useState } from "react";
import { Footer, Layout } from "@components";
import { useMediaQuery } from "usehooks-ts";
import { useOptionalScroll } from "@repo/core";
import { mediaScreenQuery } from "@/media";
import { useScrollScroller } from "@/scroll/useScrollScroller";
import { useLocaleStore } from "@/i18n/locale";
import {
	AboutContent,
	Faq,
	Leistungen,
	StudioCta,
	StudioIntro
} from "./content";
import { studioCopy } from "./copy";
import styles from "./Studio.module.scss";
import portraitUrl from "./images/redde_bw.jpg";

const chapterIds = ["about", "services", "faq"] as const;

type ChapterId = (typeof chapterIds)[number];

const Studio = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = studioCopy[locale];
	const isMobile = useMediaQuery(mediaScreenQuery());
	const scroll = useOptionalScroll();
	const scroller = useScrollScroller();
	const [activeChapter, setActiveChapter] = useState<ChapterId>("about");

	const chapters = [
		{ id: "about" as const, label: copy.about },
		{ id: "services" as const, label: copy.services },
		{ id: "faq" as const, label: copy.faq }
	];

	const getViewport = () =>
		scroller ??
		document.querySelector<HTMLElement>("[data-scroll-orientation]");

	const getNavOffset = () => (isMobile ? 108 : 120);

	useEffect(() => {
		const updateActiveChapter = () => {
			const viewport = getViewport();
			const marker = isMobile ? 128 : 200;
			const viewportTop = viewport?.getBoundingClientRect().top ?? 0;
			let current: ChapterId = "about";

			for (const id of chapterIds) {
				const section = document.getElementById(id);
				if (!section) continue;
				if (
					section.getBoundingClientRect().top - viewportTop <=
					marker
				) {
					current = id;
				}
			}

			setActiveChapter(current);
		};

		updateActiveChapter();

		const viewport = getViewport();
		viewport?.addEventListener("scroll", updateActiveChapter, {
			passive: true
		});
		const unsubscribe = scroll?.subscribe(updateActiveChapter);

		return () => {
			viewport?.removeEventListener("scroll", updateActiveChapter);
			unsubscribe?.();
		};
	}, [isMobile, scroll, scroller]);

	const scrollToChapter = (id: ChapterId) => {
		const section = document.getElementById(id);
		const viewport = getViewport();
		if (!section) return;

		setActiveChapter(id);

		const navOffset = getNavOffset();
		const currentScroll =
			scroll?.getSnapshot().scroll ?? viewport?.scrollTop ?? 0;
		const viewportTop = viewport?.getBoundingClientRect().top ?? 0;
		const top = Math.max(
			0,
			section.getBoundingClientRect().top -
				viewportTop +
				currentScroll -
				navOffset
		);

		if (scroll) {
			scroll.scrollTo(top);
			return;
		}

		if (viewport) {
			viewport.scrollTo({ top, behavior: "smooth" });
			return;
		}

		section.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	return (
		<Layout>
			<article className={`page ${styles.page}`} id="studio">
				<header className={`page-header left justify-end`}>
					<div className="headline">
						<h1>{copy.title}</h1>
						<p>{copy.intro}</p>
					</div>
					{/* <nav
						className={styles.chapterNav}
						aria-label={copy.navLabel}
					>
						{chapters.map((chapter) => {
							const isActive = activeChapter === chapter.id;
							return (
								<button
									key={chapter.id}
									type="button"
									className={`${styles.chapterLink}${
										isActive
											? ` ${styles.chapterLinkActive}`
											: ""
									}`}
									aria-current={isActive ? "true" : undefined}
									onClick={() => scrollToChapter(chapter.id)}
								>
									{chapter.label}
								</button>
							);
						})}
					</nav> */}
					<figure className={styles.portrait}>
						<figcaption>Patrick Hanke</figcaption>
						<img
							src={portraitUrl}
							alt="Patrick Hanke"
							width={220}
							height={260}
						/>
					</figure>
				</header>
				<div className={`page-content right ${styles.content}`}>
					<AboutContent />
					<Leistungen />
					<Faq />
				</div>
			</article>
			<StudioCta />
			<Footer fixed={[false, false]} />
		</Layout>
	);
};

export default Studio;
