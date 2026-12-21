import { useLocaleStore } from "@/i18n/locale";

const Impressum = () => {
	const locale = useLocaleStore((state) => state.locale);

	if (locale === "en") {
		return (
			<div className="text-content">
				<h1>Imprint</h1>

				<h3>Information according to § 5 TMG</h3>
				<p>
					Patrick Hanke <br />
					Bergmannsweg 5 <br />
					79111 Freiburg <br />
				</p>

				<h3>Contact</h3>
				<p>
					Phone: +4915164716453 <br />
					E-Mail: info@patwork.net <br />
				</p>

				<h3>VAT ID</h3>
				<p>
					VAT identification number according to § 27 a of the German
					VAT Act: <br />
					DE326042018
				</p>

				<h3>Professional liability insurance</h3>
				<p>
					Name and registered office of the insurer: <br />
					R+V Allgemeine Versicherung AG <br />
					Raiffeisenplatz 1 <br />
					65189 Wiesbaden
				</p>

				<p>
					Territorial scope of the insurance: <br />
					Germany
				</p>

				<h3>Consumer dispute resolution</h3>
				<p>
					We are neither willing nor obliged to participate in dispute
					resolution proceedings before a consumer arbitration board.
				</p>

				<h3>Liability for content</h3>
				<p>
					As a service provider, we are responsible for our own
					content on these pages in accordance with § 7 (1) TMG and
					general law. According to §§ 8 to 10 TMG, however, we are
					not obliged to monitor transmitted or stored third-party
					information or to investigate circumstances that indicate
					illegal activity.
				</p>

				<p>
					Obligations to remove or block the use of information under
					general law remain unaffected. Liability in this respect is
					only possible from the time we become aware of a specific
					infringement. If we become aware of such infringements, we
					will remove the content immediately.
				</p>

				<h3>Liability for links</h3>
				<p>
					Our offer contains links to external third-party websites
					whose content we cannot influence. We therefore cannot
					accept any liability for this external content. The
					respective provider or operator of the linked pages is
					always responsible for their content. The linked pages were
					checked for possible legal violations at the time of
					linking. Illegal content was not apparent at the time of
					linking.
				</p>

				<p>
					Permanent monitoring of the linked pages is not reasonable
					without concrete evidence of a legal violation. If we become
					aware of legal violations, we will remove such links
					immediately.
				</p>

				<h3>Copyright</h3>
				<p>
					The content and works created by the site operators on these
					pages are subject to German copyright law. Reproduction,
					editing, distribution, and any kind of use beyond the limits
					of copyright require the written consent of the respective
					author or creator. Downloads and copies of this site are
					only permitted for private, non-commercial use.
				</p>

				<p>
					Where content on this site was not created by the operator,
					the copyrights of third parties are respected. In
					particular, third-party content is marked as such. If you
					nevertheless become aware of a copyright infringement,
					please notify us. If we become aware of legal violations, we
					will remove such content immediately.
				</p>
			</div>
		);
	}

	return (
		<div className="text-content">
			<h1>Impressum</h1>

			<h3>Angaben gemäß § 5 TMG</h3>
			<p>
				Patrick Hanke <br />
				Bergmannsweg 5 <br />
				79111 Freiburg <br />
			</p>

			<h3>Kontakt</h3>
			<p>
				Telefon: +4915164716453 <br />
				E-Mail: info@patwork.net <br />
			</p>

			<h3>Umsatzsteuer-ID</h3>
			<p>
				Umsatzsteuer-Identifikationsnummer gemäß § 27 a
				Umsatzsteuergesetz: <br />
				DE326042018
			</p>

			<h3>Angaben zur Berufshaftpflichtversicherung</h3>
			<p>
				Name und Sitz des Versicherers: <br />
				R+V Allgemeine Versicherung AG <br />
				Raiffeisenplatz 1 <br />
				65189 Wiesbaden
			</p>

			<p>
				Geltungsraum der Versicherung: <br />
				Deutschland
			</p>

			<h3>Verbraucherstreitbeilegung/Universalschlichtungsstelle</h3>
			<p>
				Wir sind nicht bereit oder verpflichtet, an
				Streitbeilegungsverfahren vor einer
				Verbraucherschlichtungsstelle teilzunehmen.
			</p>

			<h3>Haftung für Inhalte</h3>
			<p>
				Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene
				Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
				verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
				Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
				gespeicherte fremde Informationen zu überwachen oder nach
				Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
				hinweisen.
			</p>

			<p>
				Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
				Informationen nach den allgemeinen Gesetzen bleiben hiervon
				unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem
				Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
				Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden
				wir diese Inhalte umgehend entfernen.
			</p>

			<h3>Haftung für Links</h3>
			<p>
				Unser Angebot enthält Links zu externen Websites Dritter, auf
				deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
				diese fremden Inhalte auch keine Gewähr übernehmen. Für die
				Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
				oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
				wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
				überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
				Verlinkung nicht erkennbar.
			</p>

			<p>
				Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist
				jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
				zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir
				derartige Links umgehend entfernen.
			</p>

			<h3>Urheberrecht</h3>
			<p>
				Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
				diesen Seiten unterliegen dem deutschen Urheberrecht. Die
				Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
				Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
				schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
				Downloads und Kopien dieser Seite sind nur für den privaten,
				nicht kommerziellen Gebrauch gestattet.
			</p>

			<p>
				Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt
				wurden, werden die Urheberrechte Dritter beachtet. Insbesondere
				werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie
				trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
				bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden
				von Rechtsverletzungen werden wir derartige Inhalte umgehend
				entfernen.
			</p>
		</div>
	);
};

export default Impressum;
