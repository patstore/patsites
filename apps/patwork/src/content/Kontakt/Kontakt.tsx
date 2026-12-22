import { Footer, Layout } from "@components";
import { kontaktCopy } from "./copy";
import { useLocaleStore } from "@/i18n/locale";
import ContactForm from "./components/ContactForm";
import styles from "./Kontakt.module.scss";

const Kontakt = () => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = kontaktCopy[locale];
	return (
		<Layout>
			<article className="page" id="contact">
				<header className="page-header left">
					<div className="headline">
						<h1>{copy.title}</h1>
						<p>{copy.intro}</p>
					</div>
					<dl className="details w-100">
						<div className="detail">
							<dt>{copy.addressLabel}</dt>
							<dd>
								{copy.address.map((line, index) => (
									<span key={line}>
										{index > 0 ? <br /> : null}
										{line}
									</span>
								))}
							</dd>
						</div>
						<div className={styles.contact_details}>
							<div className="detail">
								<dt className="label">{copy.emailLabel}</dt>
								<dd>
									<a href={`mailto:${copy.email}`}>
										{copy.email}
									</a>
								</dd>
							</div>
							<div className="detail">
								<dt className="label">{copy.phoneLabel}</dt>
								<dd>
									<a href={copy.phoneHref}>{copy.phone}</a>
								</dd>
							</div>
						</div>
					</dl>
				</header>
				<div className="page-content right justify-end">
					{/* <p className="large bold">{copy.formIntroText}</p> */}
					<ContactForm />
				</div>
			</article>
			<Footer fixed={[false, true]} />
		</Layout>
	);
};

export default Kontakt;
