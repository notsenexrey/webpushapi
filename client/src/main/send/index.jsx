import axios from 'axios';
import { useMemo, useState } from "react";

export default function Send() {
	const [data, setData] = useState({
		wait: false,
		endpoints: null,
		err: null,
	});
	function get() {
		setData(r => ({ ...r, wait: true, err: null }));
		axios.get('http://127.0.0.1:3090/list')
			.then(res => setData(r => ({ ...r, wait: false, endpoints: res.data, err: null })))
			.catch(err => setData(r => ({ ...r, wait: false, endpoints: null, err: err.toString() })))
	};
	function drop() {
		setData(r => ({ ...r, wait: true, err: null }));
		axios.get('http://127.0.0.1:3090/drop')
			.then(res => setData(r => ({ ...r, wait: false, endpoints: [], err: null })))
			.catch(err => setData(r => ({ ...r, wait: false, endpoints: null, err: err.toString() })))
	}
	return <fieldset style={{ display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
		{data.wait && <strong>Выполняется запрос...</strong>}
		{data.endpoints ? <Menu data={data.endpoints} /> : <strong>Данных нет</strong>}
		{data.err && <strong>Ошибка: {data.err}</strong>}
		<br />
		<div>
			<button disabled={data.wait} onClick={get}>{data.endpoints ? 'Обновить' : 'Получить данные'}</button>
			<button disabled={data.wait || !data.endpoints?.length} onClick={drop}>Сброс записей</button>
		</div>
	</fieldset>
}

function List({ data, content }) {
	if (!data.length) return <strong>Пусто...</strong>
	return <ul>
		{data.map(o => <Item key={o._id} {...o} content={content} />)}
	</ul>
}

function useInput() {
	const [input, setInput] = useState({
		title: '',
		body: '',
		icon: '',
	});
	const setField = useMemo(() => (k, v) => setInput(o => {
		o = { ...o };
		o[k] = v;
		return o;
	}));
	return { ...input, setField }
}

function Input({ title, body, icon, setField }) {
	const handler = k => ev => setField(k, ev.target.value);
	return <div style={{ display: 'flex', flexDirection: 'column' }}>
		<input type='text' placeholder='Заголовок' value={title} onChange={handler('title')} />
		<textarea placeholder='Содержание' value={body} onChange={handler('body')} />
		<input type='url' placeholder='Иконка пуша' value={icon} onChange={handler('icon')} />
	</div>
}

function Menu({ data }) {
	const state = useInput();
	const { title, body, icon } = state;
	return <div>
		<Input {...state} />
		<List data={data} content={{ title, body, icon }} />
	</div>
}

function sendPush(id, data) {
	return axios.post('http://127.0.0.1:3090/push/' + id, data)
}

function Item({ _id, content }) {
	const [wait, setWait] = useState(false);
	const onClick = ev => {
		setWait(true);
		sendPush(_id, content)
			.then(r => {
				console.log(_id, r);
				setWait(false);
			})
			.catch(err => {
				console.error(err);
				setWait(false);
			});
	}
	return <li>
		<button disabled={wait} onClick={onClick}>Отправить пуш</button>
	</li>
}