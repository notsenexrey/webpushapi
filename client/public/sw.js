self.addEventListener('push', function (event) {
	const data = event.data?.json() ?? {};
	console.log('push=data', data);
	const title = data.title || "Новое уведомление";
	const opt = {
		body: data.body || "Нажмите чтобы перейти на страницу",
		tag: data.tag || "notification-unknown-tag",
		icon: data.icon,
		renotify: !!data.tag,
		actions: data.actions,
	};
	console.log('push=opt', opt);
	self.registration.showNotification(title, opt);
});

self.addEventListener('notificationclick', (event) => {
	console.log('notification', event.notification)
	console.log('action', event.action)
	const clickedNotification = event.notification;
	clickedNotification.close();
	clients.openWindow("http://127.0.0.1:3000/");
});