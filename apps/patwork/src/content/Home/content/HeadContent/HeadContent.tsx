import { Link } from "@tanstack/react-router";
import { AnimateContent, AnimateText } from "@repo/core";
import { useLocaleStore } from "@/i18n/locale";
import { homeCopy } from "../../copy";

const HeadContent = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = homeCopy[locale];

	return (
		<header className="page-header left" aria-label="patwork">
			<div className="headline">
				<h1 className="large uppercase">
					<AnimateText animate="mount">{copy.titleLine1}</AnimateText>
					<AnimateText animate="mount" delay={0.12}>
						{copy.titleLine2}
					</AnimateText>
				</h1>
				<p>
					<AnimateContent delay={0.3} initial={true}>
						{copy.intro}
					</AnimateContent>
				</p>
				<div className="button-container">
					<AnimateContent delay={0.42} initial={true}>
						<Link to="/projekte">
							<button>{copy.allWorks}</button>
						</Link>
					</AnimateContent>
					<AnimateContent delay={0.54} initial={true}>
						<Link to="/preise">
							<button className="light">
								{copy.configurator}
							</button>
						</Link>
					</AnimateContent>
				</div>
			</div>
		</header>
	);
};

export default HeadContent;
