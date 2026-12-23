import { useProjects } from "@provider";

export function Article({ articleId }: { articleId: string }) {
	const article = useProjects().find((item) => item.objectId === articleId);

	if (!article) {
		return (
			<section className="page page--not-found">
				<header className="page-header">
					<h1 className="page-title">Article not found</h1>
				</header>
			</section>
		);
	}

	return (
		<div className="page">
			<header className="page-header">
				<h1 className="page-title">
					{article.title ?? article.objectId}
				</h1>
			</header>
		</div>
	);
}
