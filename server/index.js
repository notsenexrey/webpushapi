require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongojs = require('mongojs');
const webpush = require('web-push');
webpush.setVapidDetails('https://test.domain/', process.env.PUSH_PUBLIC, process.env.PUSH_PRIVATE);

const db = mongojs('playground');
const app = express();
app.use(express.json());
app.use(
	cors({
		allowedHeaders: ['content-type', 'set-cookie', 'authorization', 'user-agent'],
		credentials: true,
		origin: (err, cb) => cb(null, true),
	})
);

app.get('/list', (req, res) => {
	find(db, 'pushKeys')
		.then(arr => {
			console.log('pushkeys', arr.length)
			res.json(arr);
		})
		.catch(err => res.status(500).json(err))
})

app.post('/register', (req, res) => {
	const data = req.body;
	insert(db, 'pushKeys', data)
		.then(r => res.json(r))
		.catch(err => res.status(500).json(err))
})

app.get('/drop', (req, res) => {
	db.pushKeys.drop((err, r) => {
		if (err) return res.status(500).json(err);
		res.json(r);
	})
})

app.post('/unsub', (req, res) => {
	const url = req.body?.url;
	if (!url) return res.status(400).json({ message: 'Не передан endpoint удаляемого пуша' });
	remove(db, 'pushKeys', { endpoint: url })
		.then(r => {
			res.json({ ok: true })
		})
		.catch(err => res.status(400).json(err))
})

app.post('/push/:id', (req, res) => {
	const id = req.params.id;
	const data = req.body;
	find(db, 'pushKeys', { _id: mongojs.ObjectId(id) }, true)
		.then(doc => {
			if (!doc) return Promise.reject({ message: 'Ключи не найдены в бд' });
			const obj = JSON.stringify({
				title: data.title,
				options: {
					body: data.body
				}
			});
			console.log('obj', obj)
			return webpush.sendNotification(doc, obj, { TTL: 10000 })
		})
		.then(r => {
			res.json({ ok: true })
		})
		.catch(err => res.status(500).json(err))
})

app.listen(3090);

function insert(db, name, data) {
	return new Promise((resolve, reject) => {
		db[name].insert(data, (err, doc) => {
			if (err) return reject(err);
			resolve(doc);
		})
	})
}

function find(db, name, q = {}, one = false) {
	return new Promise((resolve, reject) => {
		db[name][one ? 'findOne' : 'find'](q, (err, r) => {
			if (err) return reject(err);
			resolve(r);
		})
	})
}

function remove(db, name, q) {
	return new Promise((resolve, reject) => {
		db[name].remove(q, (err, res) => {
			if (err) return reject(err);
			resolve(res);
		})
	})
}