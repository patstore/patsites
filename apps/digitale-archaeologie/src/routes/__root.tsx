/// <reference types="vite/client" />
import {
	Suspense,
	useCallback,
	useEffect,
	useRef,
	type CSSProperties,
	type ReactNode
} from "react";
import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRoute,
	useRouter,
	useRouterState
} from "@tanstack/react-router";
import {
	LocalizationProvider,
	PageTransition,
	resolveDocumentLang
} from "@repo/core";
import { isDraftMode } from "@repo/server";
import { DraftGate } from "@repo/ui/Draft";
import { Layout } from "@components";
import { ThemeProvider, themeScript } from "@context";
import { siteLocalization } from "@provider";
import { readPreviewSession } from "../server/preview";
import { pageSlide, routeTransitions } from "./-shell";
import "@repo/core/scroll.css";
import mainCss from "../styles/main.scss?url";

export const Route = createRootRoute({
	loader: () => readPreviewSession(),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ name: "color-scheme", content: "light dark" }
		],
		links: [
			{ rel: "stylesheet", href: mainCss },
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }
		]
	}),
	shellComponent: RootDocument,
	component: RootComponent
});

function RootDocument({ children }: { children: ReactNode }) {
	const pathname = useRouterState({
		select: (state) => state.location.pathname
	});

	return (
		<html
			lang={resolveDocumentLang(pathname, siteLocalization)}
			// The theme script sets `data-theme` before React loads.
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}

/** Browser back and forward swap pages without the slide. */
function useSkipHistoryTraversal() {
	const router = useRouter();
	const traversing = useRef(false);

	useEffect(
		() =>
			router.history.subscribe(({ action }) => {
				traversing.current =
					action.type !== "PUSH" && action.type !== "REPLACE";
			}),
		[router]
	);

	return useCallback(() => !traversing.current, []);
}

/**
 * The page wrapper fills the area beside the header. `willChange` also makes it
 * the containing block for the fixed title bar on the projects page.
 */
const pageStyle: CSSProperties = {
	height: "100%",
	minHeight: 0,
	overflow: "hidden",
	willChange: "opacity, transform"
};

const containerStyle: CSSProperties = { height: "100%" };

function RootComponent() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname
	});
	// Changes together with the rendered route, not with the URL. The page being
	// left keeps its language until the transition has copied it.
	const renderedPath = useRouterState({
		select: (state) =>
			state.matches.at(-1)?.pathname ?? state.location.pathname
	});
	const shouldAnimate = useSkipHistoryTraversal();
	const preview = Route.useLoaderData();

	return (
		<DraftGate preview={preview} locked={isDraftMode() && !preview}>
			<ThemeProvider>
				<LocalizationProvider
					pathname={renderedPath}
					{...siteLocalization}
				>
					<Layout>
						<PageTransition
							pathname={pathname}
							transitions={routeTransitions}
							fallback={pageSlide}
							shouldAnimate={shouldAnimate}
							scrollToTop={false}
							style={containerStyle}
							contentStyle={pageStyle}
						>
							<Suspense fallback={null}>
								<Outlet />
							</Suspense>
						</PageTransition>
					</Layout>
				</LocalizationProvider>
			</ThemeProvider>
		</DraftGate>
	);
}
