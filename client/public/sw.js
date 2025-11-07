self.addEventListener('push', function (event) {
	const data = event.data?.json() ?? {};
	console.log('Пришел пуш', data);
	const title = data.title || "Новое уведомление";
	const body = data.options?.body || "Нажмите чтобы перейти на страницу";

	self.registration.showNotification(title, {
		body,
		tag: "test-notification-tag",
	})
});

self.addEventListener('notificationclick', (event) => {
	console.log(event.notification)
	const clickedNotification = event.notification;
	clickedNotification.close();
	clients.openWindow("http://127.0.0.1:3000/");
});