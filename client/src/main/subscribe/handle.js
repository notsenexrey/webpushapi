import askPermission from "../../tool/permission";
import register from "../../tool/register";

export default async function handleWorker(worker) {
	try {
		const pm = worker.pushManager;
		const s = await pm.getSubscription();
		if (s) return { code: 'active', ok: true, msg: 'Уже подписан на пуши' };
		const status = await askPermission();
		console.log('Статус уведомлений', status.code, status.msg);
		if (!status.ok) return status;
		const opt = {
			userVisibleOnly: true,
			applicationServerKey: Uint8Array.fromBase64(process.env.PUBLIC_PUSH, { alphabet: 'base64url' }),
		};
		const result = await pm.subscribe(opt);
		await register(result);
		return { ok: true, code: 'fresh', msg: 'Подписан на пуши', result };
	} catch (err) {
		return { ok: false, code: 'error', msg: 'Не удалось подписаться на пуши или проверить статус пуш менеджера', err: err.toString() };
	}
}