import { useCollection } from "@repo/provider";
import { Footer } from "@components";
import type { EntryRecord, ImageRecord, PersonRecord } from "@types";
import {
	HomeAthletes,
	HomeGallery,
	HomeHero,
	HomeNews,
	HomePresentation
} from "./content";

export function Home() {
	const { items: news } = useCollection<EntryRecord>("Entry");
	const { items: gallery } = useCollection<ImageRecord>("Image");
	const { items: athletes } = useCollection<PersonRecord>("Person");

	return (
		<>
			<HomeHero />
			<HomePresentation />
			<HomeNews news={news.slice(0, 8)} />
			<HomeGallery gallery={gallery} />
			<HomeAthletes athletes={athletes.slice(0, 20)} />
			<Footer />
		</>
	);
}
