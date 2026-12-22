declare module "lenis/dist/lenis.css";

declare module "*.module.scss" {
	const classes: { readonly [key: string]: string };
	export default classes;
}
