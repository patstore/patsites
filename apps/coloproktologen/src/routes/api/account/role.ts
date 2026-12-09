import { asRecord, parseErrorResponse } from "@repo/server/auth";
import { createFileRoute } from "@tanstack/react-router";
import { sessionApi } from "../../../server/auth";

export const Route = createFileRoute("/api/account/role")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const auth = await sessionApi.requireUser(request);
				if (auth instanceof Response) {
					return auth;
				}

				const userId = auth.user.objectId;
				if (typeof userId !== "string") {
					return Response.json(
						{ message: "Ungültige Sitzung" },
						{ status: 401 }
					);
				}

				try {
					const data = await sessionApi.callFunction(
						"get_user_role_id",
						{
							user_id: userId,
							project_id: sessionApi.config.projectId
						},
						auth.token
					);
					const result =
						asRecord(asRecord(data)?.result) ?? asRecord(data);
					const id =
						typeof result?.id === "string" ? result.id : null;
					return Response.json({
						success: result?.success === true && id !== null,
						id
					});
				} catch (error) {
					return parseErrorResponse(error);
				}
			}
		}
	}
});
