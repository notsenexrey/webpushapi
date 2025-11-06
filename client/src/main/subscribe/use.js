import axios from 'axios';
import { useEffect, useState } from "react";
import get from '../../lib/get'
import subscribe from '../../lib/sub';
import unsubscribe from '../../lib/unsub';

export default function useSubscribe() {
	const [status, setStatus] = useState(null);
	useEffect(() => {
		get()
			.then(r => setStatus(r
				? { ok: true, code: 'active', msg: 'Есть активная подписка' }
				: { ok: false, code: 'empty', msg: 'Нет активной подписки' }
			))
			.catch(err => setStatus({ ok: false, code: 'error', err: err.toString(), msg: 'Ошибка при чтении воркера' }))
	}, []);
	async function run() {
		setStatus({ ok: false, code: 'wait', msg: 'Ожидание' });
		subscribe(async r => await axios.post('http://127.0.0.1:3090/register', r))
			.then(({ success, error }) => {
				const [ok, code, msg, err] = success
					? [true, 'fresh', 'Подписался на пуш']
					: [false, 'error', 'Ошибка при попытке подписаться', error.toString()];
				setStatus({ ok, code, msg, err })
			})
			.catch(err => setStatus({ ok: false, code: 'error', err: err.toString(), msg: 'Ошибка при обработке воркера' }))
	}
	async function reset() {
		setStatus({ ok: false, code: 'wait', msg: 'Ожидание' });
		unsubscribe(async r => await axios.post('http://localhost:3090/unsub', { url: r.endpoint }))
			.then(r => {
				const code = 'drop';
				const msg = 'Подписка на пуши сброшена';
				setStatus({ ok: false, code, msg });
			})
			.catch(err => setStatus({ ok: false, err: err.toString(), msg: 'Ошибка при сбросе пушей' }))
	}
	return { status, run, reset };
}