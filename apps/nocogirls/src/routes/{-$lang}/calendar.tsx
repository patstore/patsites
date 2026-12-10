import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@components";
import { PageContent } from "@provider";
import { Calendar } from "@content/Calendar";

export const Route = createFileRoute("/{-$lang}/calendar")({
	head: () => ({ meta: seo({ title: "Competitions" }) }),
	component: CalendarPage
});

function CalendarPage() {
	return (
		<PageContent path="/calendar">
			<Calendar />
		</PageContent>
	);
}
