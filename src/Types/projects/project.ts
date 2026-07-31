export type Tecnology = {
	id?: number;
	category: string;
	clase: string;
};

export type Project = {
	id?: number;
	name: string;
	description: string;
	url: string | null;
	repo?: string | null;
	image: string;
	tecnologies: Tecnology[];
	year: string;
	category?: string;
	/** Keywords / SEO */
	tags?: string[];
	/** Short architecture line for detail view */
	architecture?: string;
	/** Concrete contributions shown as highlights */
	contributions?: string[];
};
