import { useLocalization } from "@repo/core";
import { Footer } from "@components";
import { toLocalizedHref } from "@provider";
import styles from "../Privacy/Privacy.module.scss";

const EMAIL = "nocogirls@nocogirls.com";

const PROVIDER = {
	names: "Flawia Krawczyk und Theresa Schimpfössl",
	street: "Hugstetter Str. 11",
	city: "79106 Freiburg",
	country: "Deutschland"
};

function Mail() {
	return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
}

export function Impressum() {
	const { language } = useLocalization();
	const english = language === "en";

	return (
		<>
			<article className={styles.privacy}>
				<p className="eyebrow">{english ? "Legal" : "Rechtliches"}</p>
				<h1>{english ? "Legal notice" : "Impressum"}</h1>
				{english ? <English /> : <German />}
			</article>
			<Footer />
		</>
	);
}

function Address({ english }: { english: boolean }) {
	return (
		<p>
			{PROVIDER.names}
			<br />
			{PROVIDER.street}
			<br />
			{PROVIDER.city}
			<br />
			{english ? "Germany" : PROVIDER.country}
		</p>
	);
}

function German() {
	return (
		<>
			<h2>Angaben gemäß § 5 DDG</h2>
			<Address english={false} />

			<h2>Kontakt</h2>
			<p>
				E-Mail: <Mail />
			</p>

			<h2>Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)</h2>
			<Address english={false} />

			<h2>Haftung für Inhalte</h2>
			<p>
				Als Diensteanbieterinnen sind wir gemäß § 7 Abs. 1 DDG für
				eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
				verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
				Diensteanbieterinnen jedoch nicht verpflichtet, übermittelte
				oder gespeicherte fremde Informationen zu überwachen oder nach
				Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
				hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
				Nutzung von Informationen nach den allgemeinen Gesetzen bleiben
				hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst
				ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
				möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen
				entfernen wir diese Inhalte umgehend.
			</p>

			<h2>Haftung für Links</h2>
			<p>
				Unser Angebot enthält Links zu externen Websites Dritter, auf
				deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
				diese fremden Inhalte auch keine Gewähr übernehmen. Für die
				Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
				oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
				wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
				überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
				Verlinkung nicht erkennbar. Eine permanente inhaltliche
				Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte
				einer Rechtsverletzung jedoch nicht zumutbar. Bei Bekanntwerden
				von Rechtsverletzungen entfernen wir derartige Links umgehend.
			</p>

			<h2>Urheberrecht</h2>
			<p>
				Die durch die Seitenbetreiberinnen erstellten Inhalte und Werke
				auf diesen Seiten, insbesondere alle Fotografien, unterliegen
				dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung,
				Verbreitung und jede Art der Verwertung außerhalb der Grenzen
				des Urheberrechtes bedürfen der schriftlichen Zustimmung der
				jeweiligen Urheberin. Downloads und Kopien dieser Seite sind nur
				für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
				Inhalte auf dieser Seite nicht von uns erstellt wurden, werden
				die Urheberrechte Dritter beachtet. Sollten Sie trotzdem auf
				eine Urheberrechtsverletzung aufmerksam werden, bitten wir um
				einen entsprechenden Hinweis. Bei Bekanntwerden von
				Rechtsverletzungen entfernen wir derartige Inhalte umgehend.
			</p>

			<h2>Verbraucherstreitbeilegung</h2>
			<p>
				Wir sind weder bereit noch verpflichtet, an
				Streitbeilegungsverfahren vor einer
				Verbraucherschlichtungsstelle teilzunehmen.
			</p>

			<h2>Datenschutz</h2>
			<p>
				Informationen zur Verarbeitung personenbezogener Daten finden
				Sie in unserer{" "}
				<a href={toLocalizedHref("/datenschutz", "de")}>
					Datenschutzerklärung
				</a>
				.
			</p>
			<p>Stand: 10. Dezember 2026.</p>
		</>
	);
}

function English() {
	return (
		<>
			<h2>
				Information pursuant to § 5 DDG (German Digital Services Act)
			</h2>
			<Address english />

			<h2>Contact</h2>
			<p>
				Email: <Mail />
			</p>

			<h2>Responsible for content (§ 18(2) MStV)</h2>
			<Address english />

			<h2>Liability for content</h2>
			<p>
				As service providers, we are responsible for our own content on
				these pages in accordance with § 7(1) DDG and general law. Under
				§§ 8 to 10 DDG, however, we are not obliged to monitor
				transmitted or stored third-party information or to investigate
				circumstances that indicate unlawful activity. Obligations to
				remove or block the use of information under general law remain
				unaffected. Liability in this respect is only possible from the
				point in time at which we become aware of a specific
				infringement. If we become aware of such infringements, we will
				remove the content immediately.
			</p>

			<h2>Liability for links</h2>
			<p>
				Our website contains links to external third-party websites over
				whose content we have no influence. We therefore cannot accept
				any liability for this third-party content. The respective
				provider or operator of the linked pages is always responsible
				for their content. The linked pages were checked for possible
				legal violations at the time of linking, and no unlawful content
				was apparent. Continuous monitoring of the linked pages is not
				reasonable without concrete indications of an infringement. If
				we become aware of any infringements, we will remove such links
				immediately.
			</p>

			<h2>Copyright</h2>
			<p>
				The content and works created by the site operators on these
				pages, in particular all photographs, are subject to German
				copyright law. Reproduction, editing, distribution, and any kind
				of use beyond the limits of copyright law require the written
				consent of the respective author. Downloads and copies of this
				site are only permitted for private, non-commercial use. Where
				content on this site was not created by us, the copyrights of
				third parties are respected. If you nevertheless become aware of
				a copyright infringement, please let us know. If we become aware
				of any infringements, we will remove such content immediately.
			</p>

			<h2>Consumer dispute resolution</h2>
			<p>
				We are neither willing nor obliged to participate in dispute
				resolution proceedings before a consumer arbitration board.
			</p>

			<h2>Privacy</h2>
			<p>
				Information on how personal data is processed can be found in
				our{" "}
				<a href={toLocalizedHref("/datenschutz", "en")}>
					privacy notice
				</a>
				.
			</p>
			<p>Last updated: 10 December 2026.</p>
		</>
	);
}
