import { getCheckoutSession } from '#lib/stripe-checkout.js';

export async function load({ url }) {
	const sessionId = url.searchParams.get('session_id');
	const session = await getCheckoutSession(sessionId);
	return {
		hasSession: Boolean(sessionId),
		paid: Boolean(session && session.payment_status === 'paid'),
		email: session?.customer_details?.email || null,
		total: session?.amount_total != null ? Number(session.amount_total) : null,
	};
}
