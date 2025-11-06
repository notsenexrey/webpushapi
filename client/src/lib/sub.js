import permission from "./permission";
import unsubscribe from './unsub';

async function f() { }

/**
 * Включение пуш-уведомлений
 * При отсутствии воркера, следует создать его при первом открытии страницы
 */
export default async function subscribe(onSub = f, onUnsub = f) {
	const key = process.env.PUBLIC_PUSH_KEY;
	const url = process.env.PUBLIC_PUSH_WORKER_URL;
	try {
		if (!('serviceWorker' in navigator)) throw new Error('Служба фоновых процессов недоступна. Включить пуш уведомления невозможно.');
		// Отписка от существующих пушей
		await unsubscribe(onUnsub);
		// Создание нового воркера
		const worker = navigator.serviceWorker;
		const reg = await worker.getRegistration(url);
		// Запрос разрешения на отправку уведомлений
		const consent = await permission();
		if (!consent.ok) throw new Error(consent.msg);
		// Создаем endpoint у провайдера пушей
		const pm = reg.pushManager;
		const opt = {
			userVisibleOnly: true,
			applicationServerKey: Uint8Array.fromBase64(key, { alphabet: 'base64url' }),
		};
		// data = { endpoint: "https://.../", keys: {}, expirationTime: Date || null }
		// expirationTime обычно приходит null
		const data = await pm.subscribe(opt);
		await onSub(data);
		return { success: true };
	} catch (error) {
		return { success: false, error }
	}
}