import { Field, Section, TextFlip } from "@repo/core";
import type { CategoryClass } from "@data";
import { useProjectFilter } from "../useProjectFilter";
import styles from "../Projects.module.scss";

export type CountedCategory = CategoryClass & { number: number };

export function ProjectsTitle({
	categories,
	allProjects,
	allLabel
}: {
	categories: CountedCategory[];
	allProjects: number;
	allLabel: string;
}) {
	const setActiveCategories = useProjectFilter(
		(state) => state.setActiveCategories
	);
	const all = `${allLabel} (${allProjects})`;

	return (
		<Section id="projects" label="Projekte">
			<div className={styles.title_container}>
				<div>
					<h1>
						<Field id="title" label="Titel">
							Alle Projekte
						</Field>
					</h1>
					<p>
						<Field id="lede" label="Einleitung">
							Eine Übersicht über unserer Projekte der letzten
							Jahre.
						</Field>
					</p>
				</div>
				<div className={styles.filters}>
					<p
						className="uppercase text-block"
						onClick={() => setActiveCategories([])}
					>
						<TextFlip text={all} nextText={all} />
					</p>
					{categories.map((category) => {
						const label = `${category.title} (${category.number})`;
						return (
							<p
								key={category.objectId}
								className="uppercase"
								onClick={() =>
									setActiveCategories([category.objectId])
								}
							>
								<TextFlip text={label} nextText={label} />
							</p>
						);
					})}
				</div>
			</div>
		</Section>
	);
}
