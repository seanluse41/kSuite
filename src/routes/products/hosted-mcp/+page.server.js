import { hostedMcp } from '#lib/data/products.js';
import { requireCatalog, mergeProduct, packPrice } from '#lib/catalog.js';

export async function load() {
	const bySlug = await requireCatalog();
	return { product: mergeProduct(hostedMcp, bySlug), pack: packPrice(bySlug) };
}
