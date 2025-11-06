/**
 * Отключение пуш уведомлений
 */
export default async function unsubscribe(cb = (async () => { })) {
	if (!('serviceWorker' in navigator)) throw new Error('Служба фоновых процессов недоступна. Выключить пуш уведомления невозможно.');
	const url = process.env.PUBLIC_PUSH_WORKER_URL;
	const reg = await navigator.serviceWorker.getRegistration(url);
	if (!reg) return;
	const sub = await reg.pushManager.getSubscription();
	if (sub) {
		const key = sub.getKey('p256dh');
		const auth = sub.getKey('auth');
		const obj = {
			endpoint: sub.endpoint,
			expirationTime: sub.expirationTime,
			keys: {
				p256dh: key,
				auth
			},
		};
		await sub.unsubscribe();
		await cb(obj);
	}
	await reg.unregister();
}