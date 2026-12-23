import type { ErrorComponentProps } from "@tanstack/react-router";

export function NotFound() {
	return (
		<section className="page page--not-found">
			<header className="page-header">
				<h1 className="page-title">404</h1>
				<p className="page-lede">Page not found</p>
			</header>
		</section>
	);
}

export function RouteError({ error }: ErrorComponentProps) {
	return (
		<section className="page">
			<header className="page-header">
				<h1 className="page-title">Error</h1>
				<p className="page-lede">
					{error instanceof Error ? error.message : String(error)}
				</p>
			</header>
		</section>
	);
}
