import { create } from "zustand";

type ProjectFilter = {
	/** `Category` objectIds. Empty shows every project. */
	activeCategories: string[];
	setActiveCategories: (activeCategories: string[]) => void;
};

/** Kept outside the page so the filter survives a visit to a project. */
export const useProjectFilter = create<ProjectFilter>((set) => ({
	activeCategories: [],
	setActiveCategories: (activeCategories) => set({ activeCategories })
}));
