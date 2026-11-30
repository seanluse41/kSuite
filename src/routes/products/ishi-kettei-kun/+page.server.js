import { ishiKetteiKun } from '#lib/data/products.js';
import { getCatalog, mergeProduct } from '#lib/catalog.js';

export async function load() {
	const { bySlug } = await getCatalog();
	return { product: mergeProduct(ishiKetteiKun, bySlug) };
}
