import { Link } from "@tanstack/react-router";
import { AnimateText } from "@repo/core";
import { AnimateContent } from "@/animations";
import { useLocaleStore } from "@/i18n/locale";
import { homeCopy } from "../../copy";

const HeadContent = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = homeCopy[locale];

	return (
		<header className="page-header left" aria-label="patwork">
			<div className="headline">
				<h1 className="large uppercase">
					<AnimateText>{copy.titleLine1}</AnimateText>
					<AnimateText delay={0.12}>{copy.titleLine2}</AnimateText>
				</h1>
				<p>
					<AnimateContent delay={0.28}>{copy.intro}</AnimateContent>
				</p>
				<Link to="/projekte">{copy.allWorks}</Link>
			</div>
		</header>
	);
};

export default HeadContent;
