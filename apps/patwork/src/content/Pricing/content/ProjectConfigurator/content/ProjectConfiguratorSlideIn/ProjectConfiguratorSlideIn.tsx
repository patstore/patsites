import { SlideIn } from "@/ui";
import { useLocaleStore } from "@/i18n/locale";
import InfoPanel from "../../components/InfoPanel";
import { configuratorCopy } from "../../constants/copy";
import type { ProjectBrief } from "../../functions/brief";
import { isPricingTag, slideInCopy, type SlideInKey } from "./constants";
import styles from "./ProjectConfiguratorSlideIn.module.scss";
import { Dispatch, SetStateAction } from "react";

type ProjectConfiguratorSlideInProps = {
	isOpen: boolean;
	setIsOpen: Dispatch<SetStateAction<boolean>>;
	contentKey: SlideInKey | null;
	brief: ProjectBrief;
};

const ProjectConfiguratorSlideIn = ({
	isOpen,
	setIsOpen,
	contentKey,
	brief
}: ProjectConfiguratorSlideInProps) => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = slideInCopy[locale];
	const configurator = configuratorCopy[locale];
	const tag =
		contentKey && isPricingTag(contentKey) ? copy.tags[contentKey] : null;
	const monthlyFee = contentKey === "monthlyFee" ? copy.monthlyFee : null;
	const title = monthlyFee?.title ?? tag?.title ?? copy.infoTitle;
	const explanation = monthlyFee?.explanation ?? tag?.explanation ?? null;

	return (
		<SlideIn isOpen={isOpen} setIsOpen={setIsOpen} title={title}>
			{explanation ? (
				<div className={styles.body}>
					<p className={styles.explanation}>{explanation}</p>
				</div>
			) : (
				<InfoPanel copy={configurator} brief={brief} />
			)}
		</SlideIn>
	);
};

export default ProjectConfiguratorSlideIn;
