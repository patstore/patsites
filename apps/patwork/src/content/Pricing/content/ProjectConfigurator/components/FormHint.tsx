import { useEffect, useState } from "react";
import styles from "../ProjectConfigurator.module.scss";

const HINT_MS = 5000;

type FormHintProps = {
	token: number;
	message: string;
	closeLabel: string;
	embedded?: boolean;
};

const FormHint = ({
	token,
	message,
	closeLabel,
	embedded = false
}: FormHintProps) => {
	const [session, setSession] = useState(token);
	const [visible, setVisible] = useState(token > 0 && message.length > 0);

	if (token !== session) {
		setSession(token);
		setVisible(token > 0 && message.length > 0);
	}

	useEffect(() => {
		if (!visible) return;
		const timer = window.setTimeout(() => setVisible(false), HINT_MS);
		return () => window.clearTimeout(timer);
	}, [session, visible]);

	if (!visible) return null;

	return (
		<div
			key={token}
			className={
				embedded
					? `${styles.formHint} ${styles.formHintEmbedded}`
					: styles.formHint
			}
			role="status"
		>
			<p className={styles.formHintText}>{message}</p>
			<button
				type="button"
				className={styles.formHintClose}
				aria-label={closeLabel}
				onClick={() => setVisible(false)}
			>
				×
			</button>
			<span className={styles.formHintBar} />
		</div>
	);
};

export default FormHint;
