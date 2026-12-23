import { useRef, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { departWithElement } from "@repo/core";
import { isPageTransitioning, useLocalizedPath, type Project } from "@provider";

/** Share of the viewport the project page reserves for title and description. */
const INFO_COLUMN_RATIO = 0.33;

/**
 * Link to a project page. A plain click morphs the cropped thumbnail into the
 * place it takes on that page: shifted right by the info column and widened
 * until the whole image fits.
 */
export function ProjectLink({
	project,
	className,
	children
}: {
	project: Project;
	className?: string;
	children: ReactNode;
}) {
	const ref = useRef<HTMLAnchorElement>(null);
	const navigate = useNavigate();
	const href = useLocalizedPath()(`/projekte/${project.slug}`);

	return (
		<Link
			ref={ref}
			to={href}
			className={className}
			aria-label={project.title ?? undefined}
			onClick={(event) => {
				if (
					event.metaKey ||
					event.ctrlKey ||
					event.shiftKey ||
					event.button !== 0
				) {
					return;
				}
				event.preventDefault();
				const source = ref.current;
				if (
					!source ||
					isPageTransitioning() ||
					document.querySelector("[data-departure]")
				) {
					return;
				}
				departWithElement({
					source,
					navigate: () => void navigate({ href }),
					target: ({ image }) => {
						const height = window.innerHeight - 24;
						const scroller = source.closest(
							"[data-scroll-orientation]"
						);
						const scrollerLeft =
							scroller?.getBoundingClientRect().left ?? 0;
						return {
							left:
								scrollerLeft +
								window.innerWidth * INFO_COLUMN_RATIO,
							top: 12,
							// At this width `object-fit: cover` crops nothing.
							width:
								height *
								(image.naturalWidth / image.naturalHeight),
							height
						};
					}
				});
			}}
		>
			{children}
		</Link>
	);
}
