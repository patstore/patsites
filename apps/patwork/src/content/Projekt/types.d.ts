import type { ArticleClass } from "@data";

export type ProjektProps = {
    project: ArticleClass;
};

export type ProjektHeaderProps = {
    title: string;
};

export type ProjektContentProps = {
    project: ArticleClass;
    /** Shows image.title and image.description above each image. */
    showImageHeadline?: boolean;
};

export type NextProjectProps = {
    project: ArticleClass;
};
