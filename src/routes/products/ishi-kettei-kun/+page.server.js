import { ishiKetteiKun } from '#lib/data/products.js';
import { requireCatalog, mergeProduct } from '#lib/catalog.js';

export async function load() {
	const bySlug = await requireCatalog();
	return { product: mergeProduct(ishiKetteiKun, bySlug) };
}
