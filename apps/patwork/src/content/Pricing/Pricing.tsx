import { Footer, Layout } from "@components";
import { useLocaleStore } from "@/i18n/locale";
import { ProjectConfigurator } from "./content";
import { configuratorCopy } from "./content/ProjectConfigurator/constants/copy";

const Pricing = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = configuratorCopy[locale];

	return (
		<Layout>
			<article className="page" id="preise">
				<header className="page-header left justify-end">
					<div className="headline">
						<h1
							className={
								locale === "de" ? "word-break" : undefined
							}
							aria-label={
								locale === "de" ? copy.title : undefined
							}
						>
							{locale === "de" ? (
								<>
									Projekt
									<wbr />
									konfigurator
								</>
							) : (
								copy.title
							)}
						</h1>
						<p>{copy.intro}</p>
					</div>
				</header>
				<div className="page-content right align-self-end">
					<ProjectConfigurator />
				</div>
			</article>
			<Footer fixed={[true, true]} />
		</Layout>
	);
};

export default Pricing;
