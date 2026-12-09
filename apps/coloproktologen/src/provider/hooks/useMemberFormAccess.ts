import { useEffect, useState } from "react";
import { apiGet } from "../data";
import { useSiteContext } from "../context";

/** Parse `_Role` objectId that may open the member registration form. */
export const MEMBER_FORM_ROLE = "CfX2FrZlwb";

const roleIds = new Map<string, string | null>();
let pendingRole: {
	userId: string;
	promise: Promise<string | null>;
} | null = null;

function roleIdFor(userId: string): Promise<string | null> {
	if (roleIds.has(userId)) {
		return Promise.resolve(roleIds.get(userId) ?? null);
	}
	if (pendingRole?.userId === userId) {
		return pendingRole.promise;
	}

	const promise = apiGet<{ success: boolean; id: string | null }>(
		"/api/account/role"
	)
		.then((response) => {
			console.log(response);
			const id =
				response.success && typeof response.id === "string"
					? response.id
					: null;
			roleIds.set(userId, id);
			return id;
		})
		.finally(() => {
			if (pendingRole?.promise === promise) {
				pendingRole = null;
			}
		});

	pendingRole = { userId, promise };
	return promise;
}

/** Whether the signed-in user may open the member registration form. */
export function useMemberFormAccess() {
	const { loading, user } = useSiteContext();
	const [roleId, setRoleId] = useState<string | null>(null);
	const [roleReady, setRoleReady] = useState(false);

	useEffect(() => {
		if (loading) {
			return;
		}
		if (!user || user.is_superuser) {
			setRoleId(null);
			setRoleReady(true);
			return;
		}
		if (roleIds.has(user.objectId)) {
			setRoleId(roleIds.get(user.objectId) ?? null);
			setRoleReady(true);
			return;
		}

		let cancelled = false;
		setRoleReady(false);
		roleIdFor(user.objectId)
			.then((id) => {
				if (!cancelled) {
					setRoleId(id);
				}
			})
			.catch(() => {
				if (!cancelled) {
					setRoleId(null);
				}
			})
			.finally(() => {
				if (!cancelled) {
					setRoleReady(true);
				}
			});

		return () => {
			cancelled = true;
		};
	}, [loading, user]);

	const pending =
		loading || Boolean(user && !user.is_superuser && !roleReady);
	const hasAccess = Boolean(
		user && (user.is_superuser || roleId === MEMBER_FORM_ROLE)
	);

	return { pending, hasAccess, user };
}
