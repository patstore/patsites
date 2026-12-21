import { LOCALES, useLocaleStore, navigationCopy } from "@/i18n/locale";

type LanguageSwitchProps = {
	decorative?: boolean;
};

const LanguageSwitch = ({ decorative = false }: LanguageSwitchProps) => {
	const locale = useLocaleStore((state) => state.locale);
	const setLocale = useLocaleStore((state) => state.setLocale);

	return (
		<div
			className="head-navigation-lang"
			role={decorative ? undefined : "group"}
			aria-label={decorative ? undefined : navigationCopy[locale].language}
		>
			{LOCALES.map((code, index) => {
				const active = code === locale;
				const className = `head-navigation-lang-option${active ? " is-active" : ""}`;

				return (
					<span
						key={code}
						className="head-navigation-lang-item"
					>
						{index > 0 ? (
							<span
								className="head-navigation-lang-separator"
								aria-hidden="true"
							>
								/
							</span>
						) : null}
						{decorative ? (
							<span className={className}>{code}</span>
						) : (
							<button
								type="button"
								className={className}
								aria-pressed={active}
								onClick={() => setLocale(code)}
							>
								{code}
							</button>
						)}
					</span>
				);
			})}
		</div>
	);
};

export default LanguageSwitch;
