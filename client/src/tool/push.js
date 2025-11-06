import createWorker from './worker';

export default async function registerPush() {
	console.log('[1] Создание воркера')
	const worker = await createWorker();
	const key = process.env.PUBLIC_PUSH;
	console.log('[2.1] Ключ для расшифровки пушей', key);
	console.log('[2.2] base64 -> uint8arr', Uint8Array.fromBase64(key, { alphabet: 'base64url' }))
	const opt = {
        userVisibleOnly: true,
        applicationServerKey: Uint8Array.fromBase64(key, { alphabet: 'base64url' }),
    };
	console.log('[3.1] Попытка подписаться на пуши');
	const manager = await worker.pushManager.subscribe(opt);
	console.log('[3.2] Подписан на пуши', manager);
	console.log('[3.3] Содержимое менеджера', JSON.stringify(manager));
	return manager;
}