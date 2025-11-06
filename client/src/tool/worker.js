export default function worker() {
	return navigator.serviceWorker
		.register('./sw.js')
		.then(function (registration) {
			console.log('Воркер зарегистрирован');
			return registration;
		})
		.catch(function (err) {
			console.error('Не получилось зарегистрировать воркер', err);
		});
}