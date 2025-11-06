self.addEventListener('push', function (event) {
	console.log('Пришел пуш', event);
	const data = event.data?.json() ?? {};
	const title = data.title || "Новое уведомление";
	const body = data.message || "Нажмите чтобы перейти на страницу";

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