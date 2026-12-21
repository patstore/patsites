import type { ProjectBrief } from "../functions/brief";
import type { ConfiguratorCopy } from "../constants/copy";
import styles from "../ProjectConfigurator.module.scss";

type InfoPanelProps = {
	copy: ConfiguratorCopy;
	brief: ProjectBrief;
};

const InfoPanel = ({ copy, brief }: InfoPanelProps) => {
	return (
		<div className={styles.infoBody}>
			<p>{copy.intro}</p>
			<div className={styles.scale}>
				{brief.scale ? (
					<>
						<p className={styles.scaleValue}>{brief.scale}</p>
						<p>
							{copy.sizeCaption} {brief.totalSize}
							<span className={styles.scaleLabel}>
								{brief.scaleLabel}
							</span>
						</p>
					</>
				) : (
					<p>{copy.sizePending}</p>
				)}
			</div>
			{brief.sections.map((section) => (
				<div key={section.id} className={styles.info_body_details}>
					<h3>{section.title}</h3>
					{section.note ? <p>{section.note}</p> : null}
					{section.paragraphs.map((paragraph) => (
						<p
							key={paragraph.slice(0, 24)}
							className={styles.detailText}
						>
							{paragraph}
						</p>
					))}
					{section.groups ? (
						section.groups.map((group) => (
							<div key={group.title} className={styles.sizeGroup}>
								<h4>{group.title}</h4>
								<div className={styles.info_details}>
									{group.rows.map((row, index) => (
										<div
											key={`${group.title}-${index}`}
											className={styles.info_label}
										>
											{row.value}
										</div>
									))}
								</div>
							</div>
						))
					) : section.rows.length > 0 ? (
						<div className={styles.info_details}>
							{section.rows.map((row, index) => (
								<div
									key={`${section.id}-${index}`}
									className={styles.info_label}
								>
									{row.value}
								</div>
							))}
						</div>
					) : null}
				</div>
			))}
		</div>
	);
};

export default InfoPanel;
