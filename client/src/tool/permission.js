export default function permission() {
	return new Promise((resolve, reject) => {
		const res = Notification.requestPermission(r => {
			const obj = check(r);
			resolve(obj);
		});
		if (!res) return;
		res.then(r => {
			const obj = check(r);
			resolve(obj);
		}).catch(reject)
	})
}

function check(code) {
	const ok = code === 'granted';
	const msg = {
		granted: 'Уведомления разрешены',
		denied: 'Уведомления заблокированы',
	};
	return { code, ok, msg: msg[code] };
}