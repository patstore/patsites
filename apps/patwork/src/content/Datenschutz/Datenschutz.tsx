import { useLocaleStore } from "@/i18n/locale";
import DatenschutzDe from "./DatenschutzDe";
import DatenschutzEn from "./DatenschutzEn";

const Datenschutz = () => {
	const locale = useLocaleStore((state) => state.locale);
	return locale === "en" ? <DatenschutzEn /> : <DatenschutzDe />;
};

export default Datenschutz;
