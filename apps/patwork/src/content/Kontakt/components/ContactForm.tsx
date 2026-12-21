import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { env } from "@/env";
import { useLocaleStore } from "@/i18n/locale";
import { kontaktCopy } from "../copy";
import axiosclient from "../axios/axios";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORM_REFERENCE_ID = "xAwg6JBYUb";

type ErrorKey = "text" | "email" | "privacy" | "send";

type ContactFormProps = {
	className?: string;
};

const ContactForm = ({ className }: ContactFormProps) => {
	const locale = useLocaleStore((state) => state.locale);
	const copy = kontaktCopy[locale];
	const [text, setText] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [website, setWebsite] = useState("");
	const [privacy, setPrivacy] = useState(false);
	const [loading, setLoading] = useState(false);
	const [sent, setSent] = useState(false);
	const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);

	const errors = {
		text: copy.errorText,
		email: copy.errorEmail,
		privacy: copy.errorPrivacy,
		send: copy.errorSend
	} as const;
	const error = errorKey ? errors[errorKey] : null;

	const markEditing = () => {
		if (sent) setSent(false);
		if (errorKey) setErrorKey(null);
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (loading) return;
		setErrorKey(null);

		if (website.trim()) {
			setSent(true);
			return;
		}

		const message = text.trim();
		const mail = email.trim();
		if (!message) {
			setErrorKey("text");
			document.getElementById("contact-text")?.focus();
			return;
		}
		if (!emailPattern.test(mail)) {
			setErrorKey("email");
			document.getElementById("contact-email")?.focus();
			return;
		}
		if (!privacy) {
			setErrorKey("privacy");
			document.getElementById("contact-privacy")?.focus();
			return;
		}

		if (
			!env.patstore.apiUrl ||
			!env.patstore.appId ||
			!env.patstore.restKey
		) {
			setErrorKey("send");
			return;
		}

		setLoading(true);
		try {
			await axiosclient().post("/classes/Item", {
				type: "form",
				reference_id: FORM_REFERENCE_ID,
				data: {
					email: mail,
					phone: phone.trim(),
					message,
					subject: copy.subject,
					source: "contact"
				}
			});
			setSent(true);
		} catch {
			setErrorKey("send");
		} finally {
			setLoading(false);
		}
	};

	return (
		<form
			className={["form", className].filter(Boolean).join(" ")}
			onSubmit={handleSubmit}
			noValidate
		>
			<div className="form-honeypot" aria-hidden="true">
				<label htmlFor="contact-website">Website</label>
				<input
					id="contact-website"
					name="website"
					type="text"
					tabIndex={-1}
					autoComplete="off"
					value={website}
					onChange={(event) => setWebsite(event.target.value)}
				/>
			</div>
			<div className="form-text">
				<textarea
					id="contact-text"
					name="message"
					value={text}
					placeholder={copy.textPlaceholder}
					maxLength={4000}
					required
					aria-invalid={errorKey === "text"}
					onChange={(event) => {
						setText(event.target.value);
						markEditing();
					}}
				/>
				<label className="form-label" htmlFor="contact-text">
					{copy.text}
				</label>
			</div>
			<div className="form-fields">
				<div className="form-field">
					<input
						id="contact-email"
						name="email"
						type="email"
						inputMode="email"
						autoComplete="email"
						placeholder={copy.emailPlaceholder}
						value={email}
						maxLength={200}
						required
						aria-invalid={errorKey === "email"}
						onChange={(event) => {
							setEmail(event.target.value);
							markEditing();
						}}
					/>
					<label className="form-label" htmlFor="contact-email">
						{copy.emailLabel}
					</label>
				</div>
				<div className="form-field">
					<input
						id="contact-phone"
						name="phone"
						type="tel"
						inputMode="tel"
						autoComplete="tel"
						placeholder={copy.phonePlaceholder}
						value={phone}
						maxLength={40}
						onChange={(event) => {
							setPhone(event.target.value);
							markEditing();
						}}
					/>
					<label className="form-label" htmlFor="contact-phone">
						{copy.phoneLabel}
						<span className="form-optional">{copy.optional}</span>
					</label>
				</div>
			</div>
			<div className="form-actions">
				<div className="form-consent">
					<input
						id="contact-privacy"
						name="privacy"
						type="checkbox"
						checked={privacy}
						aria-labelledby="contact-privacy-label"
						aria-invalid={errorKey === "privacy"}
						onChange={(event) => {
							setPrivacy(event.target.checked);
							markEditing();
						}}
					/>
					<span id="contact-privacy-label">
						<label htmlFor="contact-privacy">
							{copy.privacyLead}
						</label>
						<Link to="/datenschutz">{copy.privacyLink}</Link>
						<label htmlFor="contact-privacy">
							{copy.privacyTail}
						</label>
					</span>
				</div>
				<button
					className="full"
					type="submit"
					disabled={loading || !privacy}
				>
					{loading ? copy.sending : copy.submit}
				</button>
				{error ? (
					<p className="form-message" role="alert">
						{error}
					</p>
				) : sent ? (
					<p className="form-message" role="status">
						{copy.sent}
					</p>
				) : null}
			</div>
		</form>
	);
};

export default ContactForm;
