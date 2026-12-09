export type Person = {
	name: string | null;
	portrait?: string | null;
	text?: string | null;
	email?: string | null;
	order_vors: number;
	order_praes: number;
	data?: {
		info?: string;
		order: number;
	};
};
