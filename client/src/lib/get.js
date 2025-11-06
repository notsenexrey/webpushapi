/**
 * Получение активной подписки на пуши (проверка, есть ли она вообще)
 * https://developer.mozilla.org/en-US/docs/Web/API/PushSubscription
 * @returns {Promise<PushSubscription | null>}
 */
export default async function get() {
	const url = process.env.PUBLIC_PUSH_WORKER_URL;
	const reg = await navigator.serviceWorker.getRegistration(url);
	if (!reg) return reg;
	const pm = reg.pushManager;
	const sub = await pm.getSubscription();
	return sub;
}