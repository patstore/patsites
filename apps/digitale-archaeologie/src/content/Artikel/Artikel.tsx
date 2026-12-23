import { Field, Section, useLocalization } from "@repo/core";

export function Artikel() {
	const { language } = useLocalization();

	return (
		<Section id="artikel" label="Artikel">
			<section className="page">
				<header className="page-header">
					<h1 className="page-title">
						<Field id="title" label="Titel">
							Artikel
						</Field>
					</h1>
					<p className="page-lede">
						{language === "de" ? (
							<Field id="lede" label="Einleitung">
								Dies ist die Artikelseite auf Deutsch.
							</Field>
						) : (
							<Field id="lede" label="Einleitung">
								Dies ist die Artikelseite.
							</Field>
						)}
					</p>
				</header>
			</section>
		</Section>
	);
}
