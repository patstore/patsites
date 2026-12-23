import { createFileRoute } from "@tanstack/react-router";
import { Article } from "@content/Article/Article";

export const Route = createFileRoute("/articles/$article_id")({
	component: ArticlePage
});

function ArticlePage() {
	const { article_id } = Route.useParams();
	return <Article articleId={article_id} />;
}
