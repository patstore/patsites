import { useGetImages } from "@provider";
import settings from "@settings";
import { Button, FlexBox, SlideIn } from "@ui";
import { useState } from "react";

const html = `<div><p></p><p><span style="color: rgb(85, 85, 85);">Mit tiefer Trauer, aber auch in großer Dankbarkeit, nehmen wir Abschied von unserem Gründer der Deutschen Gesellschaft für Koloproktologie, einem Visionär, dem unermüdlichen Architekten der modernen, interdisziplinären Koloproktologie, einem überall und alle Zeit sehr geschätzten Kollegen und Freund.</span></p><p><span style="color: rgb(85, 85, 85);">Er war nicht nur das Fundament und das Herz unserer Fachgesellschaft, sondern ein Pionier, der ein neues, medizinisches Fachgebiet in Deutschland geformt, geeint und maßgeblich vorangebracht hat.</span></p><p><span style="color: rgb(85, 85, 85);">Als die Koloproktologie in Deutschland noch am Anfang stand, erkannte er die Notwendigkeit einer eigenen Heimat, einer eigenständigen Gesellschaft für diese Disziplin. Als Gründungsvater legte er 1990 gemeinsam mit einigen, wenigen Kollegen des Berufsverbandes für Coloproktologie Deutschlands den Grundstein für unsere Gesellschaft. Interdisziplinarität hört man heute täglich und überall, aber für Thorolf Hager war das schon 1990 auf der Agenda.</span></p><p><span style="color: rgb(85, 85, 85);">In den entscheidenden Aufbruchsjahren von 1990 bis 1991 führte er die Gesellschaft als deren erster Präsident. Er gab ihr eine Stimme, eine Richtung und ein klares Profil in der medizinischen Landschaft.</span></p><p><span style="color: rgb(85, 85, 85);">Über ein ganzes Jahrzehnt hinweg – von 1992 bis 2002 – hielt er als Generalsekretär im Hintergrund die Fäden zusammen. Mit organisatorischer Perfektion, unendlicher Energie und diplomatischem Geschick formte er die Gesellschaft zu dem starken Netzwerk, das sie heute ist.</span></p><p><span style="color: rgb(85, 85, 85);">Sein Wirken reichte weit über den Operationssaal und die akademischen Hörsäle hinaus. Ob als langjähriger Chefarzt in Kronach, als Herausgeber der Fachzeitschrift </span><em>coloproctology</em><span style="color: rgb(85, 85, 85);"> oder als Initiator wegweisender Standardwerke – er hat eine ganze Generation von Chirurginnen und Chirurgen inspiriert und ausgebildet. In Würdigung seiner besonderen Verdienste um die klinische und wissenschaftliche Koloproktologie wurde er 2004 mit dem Bundesverdienstkreuz 1. Klasse ausgezeichnet.</span></p><p><span style="color: rgb(85, 85, 85);">Aber auch außerhalb unserer Fachgesellschaft hat er in der Zeit von 1983 bis 2007 als Chirurg hier in Kronach unzähligen Patientinnen und Patienten Lebensqualität und Heilung geschenkt – nicht wenige werden sich heute sehr dankbar daran erinnern.</span></p><p><span style="color: rgb(85, 85, 85);">Wir verlieren heute nicht nur unser Ehrenmitglied, sondern einen großartigen Mentor, einen geschätzten Kollegen und ein echtes Vorbild. Sein Mut, medizinische Grenzen zu verschieben, und seine tiefe Empathie für den Menschen werden uns für immer Verpflichtung und Ansporn sein.</span></p><p><span style="color: rgb(85, 85, 85);">Unser tiefes Mitgefühl gilt in diesen schweren Stunden seiner Familie, seinen Angehörigen und allen Weggefährten.</span></p><p><span style="color: rgb(85, 85, 85);">Wir werden Prof. Dr. Thorolf Hager ein ehrendes Andenken bewahren und sein Erbe in seinem Sinne und voller Stolz weiterführen.</span></p><p><br><span style="color: rgb(85, 85, 85);">Vorstand und Präsidium</span><br><span style="color: rgb(85, 85, 85);">Deutsche Gesellschaft für Koloproktologie (DGK)</span></p></div>`;

const Obituary = ({ portrait }: { portrait: string }) => {
	const [open, setOpen] = useState(false);
	const { findImageUrl } = useGetImages();
	return (
		<>
			<Button
				background={settings.colors.primary}
				color={settings.colors.white}
				text="Nachruf"
				onClick={() => setOpen(true)}
			>
				Nachruf lesen
			</Button>
			<SlideIn open={open} cancelButtonHandler={() => setOpen(false)}>
				<FlexBox align="center" justify="center">
					<img
						src={findImageUrl(portrait)}
						alt="Portrait"
						style={{
							width: "300px",
							height: "300px",
							objectFit: "cover",
							borderRadius: "50%"
						}}
					/>
				</FlexBox>
				<h3>In Memoriam</h3>
				<div dangerouslySetInnerHTML={{ __html: html }}></div>
			</SlideIn>
		</>
	);
};

export default Obituary;
