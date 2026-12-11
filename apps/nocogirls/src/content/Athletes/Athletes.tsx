import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Field, Section, useLocalization } from "@repo/core";
import { FilterBar, Footer } from "@components";
import { useCollection } from "@repo/provider";
import type { CategoryRecord, PersonRecord } from "@types";
import { AthletesList, type AthleteStatus } from "./components/AthletesList";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import styles from "./Athletes.module.scss";

export function Athletes() {
	const { language } = useLocalization();
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState<AthleteStatus>("all");
	const [nationId, setNationId] = useState("");
	const debouncedSearch = useDebouncedValue(search, 500);
	const { items: athletes } = useCollection<PersonRecord>("Person");
	const { items: categories } = useCollection<CategoryRecord>("Category");
	const de = language === "de";

	// Nations are the categories that at least one athlete is filed under.
	const usedCategoryIds = new Set(
		athletes.flatMap((athlete) => athlete.categories ?? [])
	);
	const nations = categories
		.filter((category) => usedCategoryIds.has(category.objectId))
		.sort((a, b) => (a.title ?? "").localeCompare(b.title ?? ""));

	const statusOptions: { value: AthleteStatus; label: string }[] = [
		{ value: "all", label: de ? "Alle" : "All" },
		{ value: "active", label: de ? "Aktiv" : "Active" },
		{ value: "inactive", label: de ? "Inaktiv" : "Inactive" }
	];

	return (
		<>
			<Section id="Athletes">
				<section className={styles.athletes}>
					<div className={styles.athletes_header}>
						<div className="eyebrow transform">
							<Field id="eyebrow">
								Get information about our
							</Field>
						</div>
						<h1 id="title">{de ? "Athleten" : "Athletes"}</h1>
					</div>
					<FilterBar>
						<div
							className={styles.status}
							role="group"
							aria-label={
								de ? "Status filtern" : "Filter by status"
							}
						>
							{statusOptions.map((option) => (
								<button
									key={option.value}
									type="button"
									className={
										"button" +
										(status === option.value
											? " active"
											: "")
									}
									aria-pressed={status === option.value}
									onClick={() => setStatus(option.value)}
								>
									{option.label}
								</button>
							))}
						</div>
						<label htmlFor="nation" className={styles.field}>
							<span className={styles.input_wrap}>
								<select
									id="nation"
									aria-label="Nation"
									className={
										styles.input + " " + styles.select
									}
									value={nationId}
									onChange={(event) =>
										setNationId(event.target.value)
									}
								>
									<option value="">
										{de ? "Alle Nationen" : "All nations"}
									</option>
									{nations.map((nation) => (
										<option
											key={nation.objectId}
											value={nation.objectId}
										>
											{nation.title}
										</option>
									))}
								</select>
								<ChevronDown size={14} aria-hidden />
							</span>
						</label>
						<label htmlFor="search" className={styles.field}>
							<span className={styles.input_wrap}>
								<input
									id="search"
									type="text"
									className={styles.input}
									placeholder="Anna Kerko"
									value={search}
									onChange={(event) =>
										setSearch(event.target.value)
									}
								/>
								<Search size={14} aria-hidden />
							</span>
						</label>
					</FilterBar>
					<AthletesList
						athletes={athletes}
						categories={categories}
						search={debouncedSearch}
						status={status}
						nationId={nationId}
					/>
				</section>
			</Section>
			<Footer />
		</>
	);
}
