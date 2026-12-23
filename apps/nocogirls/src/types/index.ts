export type CategoryRecord = {
	objectId: string;
	title?: string | null;
	image?: string | null;
	categories?: string[] | null;
};

export type EntryRecord = {
	objectId: string;
	title?: string | null;
	text?: string | null;
	image?: string | null;
	state?: string | null;
	date?: string | null;
	lang?: string | null;
	/** Related event id, when the entry is linked to one. */
	event?: string | { objectId?: string | null } | null;
	categories?: string[] | null;
};

export type EventRecord = {
	objectId: string;
	title?: string | null;
	location?: string | null;
	image?: string | null;
	state?: string | null;
	dates?: unknown[] | null;
	categories?: string[] | null;
};

/** Place where an event date happens. `location` is a `Location` objectId. */
export type EventPlace = {
	type?: string | null;
	address?: string | null;
	online?: string | null;
	location?: string | null;
	map?: {
		name?: string | null;
		formatted_address?: string | null;
	} | null;
};

/** One entry of `EventRecord.dates`. */
export type EventDate = {
	id?: string | null;
	label?: string | null;
	start?: string | null;
	end?: string | null;
	full_day?: boolean | null;
	place?: EventPlace | null;
};

export type LocationRecord = {
	objectId: string;
	title?: string | null;
	name?: string | null;
	address?: string | null;
	categories?: string[] | null;
};

export type ImageRecord = {
	objectId: string;
	title?: string | null;
	description?: string | null;
	active?: boolean | null;
	file?: { url?: string; name?: string } | null;
	filePath?: string;
	thumbnailPath?: string;
	mediumPath?: string;
	file_local?: string | string[] | null;
	url?: string;
	categories?: string[] | null;
};

export type PersonRecord = {
	objectId: string;
	title?: string | null;
	description?: string | null;
	text?: string | null;
	image?: string | null;
	state?: string | null;
	/** Whether the athlete is currently competing. Unchecked counts as inactive. */
	active?: boolean | null;
	date?: string | null;
	slug?: string | null;
	categories?: string[] | null;
};

export type SiteCollections = {
	Category: CategoryRecord[];
	Entry: EntryRecord[];
	Event: EventRecord[];
	Image: ImageRecord[];
	Location: LocationRecord[];
	Person: PersonRecord[];
};
