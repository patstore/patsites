import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { MemberForm } from "../../content/App/content/MemberForm";
import { useMemberFormAccess } from "@provider";

export const Route = createFileRoute("/app/member-form")({
	component: MemberFormPage
});

function MemberFormPage() {
	const navigate = useNavigate();
	const { pending, hasAccess, user } = useMemberFormAccess();
	const denied = !pending && Boolean(user) && !hasAccess;

	// `<Navigate>` calls `router.navigate` from useLayoutEffect and treats its
	// props object as a dependency. A denied check re-renders this route before
	// it unmounts, so that effect navigates again until React aborts the page.
	useEffect(() => {
		if (denied) {
			navigate({ to: "/app/benutzerkonto", replace: true });
		}
	}, [denied, navigate]);

	if (pending || !hasAccess) {
		return null;
	}

	return <MemberForm />;
}
