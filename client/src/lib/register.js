/**
 * Создание воркера
 */
export default async function register() {
	const url = process.env.PUBLIC_PUSH_WORKER_URL;
	if (!('serviceWorker' in navigator)) throw new Error('Служба фоновых процессов недоступна. Включить пуш уведомления невозможно.');
	// Создание нового воркера
	const worker = navigator.serviceWorker;
	const reg = await worker.getRegistration(url);
	if (reg) return reg;
	return await worker.register(url);
}