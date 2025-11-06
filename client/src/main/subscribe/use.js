import axios from 'axios';
import { useEffect, useState } from "react";
import createWorker from '../../tool/worker';
import handleWorker from './handle';

export default function useSubscribe() {
	const [status, setStatus] = useState(null);
	useEffect(() => {
		navigator.serviceWorker.getRegistration('./sw.js')
			.then(r => r?.pushManager?.getSubscription())
			.then(r => setStatus(r
				? { ok: true, code: 'active', msg: 'Есть активная подписка' }
				: { ok: false, code: 'empty', msg: 'Нет активной подписки' }
			))
			.catch(err => setStatus({ ok: false, code: 'error', err, msg: 'Ошибка при чтении воркера' }))
	}, []);
	async function run() {
		setStatus({ ok: false, code: 'wait', msg: 'Ожидание' });
		navigator.serviceWorker.getRegistration('./sw.js')
			.then(r => r || createWorker())
			.then(handleWorker)
			.then(setStatus)
			.catch(err => setStatus({ ok: false, code: 'error', err, msg: 'Ошибка при обработке воркера' }))
	}
	async function reset() {
		setStatus({ ok: false, code: 'wait', msg: 'Ожидание' });
		let reg;
		navigator.serviceWorker.getRegistration('./sw.js')
			.then(r => {
				if (!r) return;
				reg = r;
				return r.pushManager.getSubscription()
			})
			.then(r => {
				if (!r) return;
				const url = r.endpoint;
				const p = axios.post('http://localhost:3090/unsub', { url });
				return Promise.all([r.unsubscribe(), reg.unregister(), p]);
			})
			.then(r => {
				const [code, msg] = r ? ['drop', 'Подписка на пуши сброшена'] : ['error', 'Ошибка при сбросе пушей'];
				setStatus({ ok: false, code, msg });
			})
	}
	return { status, run, reset };
}