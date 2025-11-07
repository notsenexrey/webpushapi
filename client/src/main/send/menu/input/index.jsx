import { useRef } from "react";

export default function Input({ title, body, icon, tag, actions, setField }) {
	const handler = k => ev => setField(k, ev.target.value);
	return <div style={{ display: 'flex', flexDirection: 'column', minWidth: '250px', gap: '4px' }}>
		<input type='text' placeholder='Заголовок' value={title} onChange={handler('title')} />
		<textarea rows={5} placeholder='Содержание' value={body} onChange={handler('body')} />
		<input type='text' placeholder='Тэг' value={tag} onChange={handler('tag')} />
		<input type='url' placeholder='Иконка пуша' value={icon} onChange={handler('icon')} />
		<hr style={{ width: '100%' }} />
		<Actions actions={actions} setField={setField} />
		<hr style={{ width: '100%' }} />
	</div>
}

function Actions({ actions, setField }) {
	const idx = useRef(0);
	const consume = () => idx.current++;
	const add = ev => {
		setField('actions', arr => {
			arr = [...arr];
			arr.push({ id: consume(), action: 'action-identifier', title: 'Текст действия', icon: 'https://.../image.ico' })
			return arr;
		})
	}
	const drop = ev => setField('actions', []);
	const remove = idx => setField('actions', arr => {
		arr = [...arr];
		arr.splice(idx, 1);
		return arr;
	})
	const changeIdx = idx => (k, v) => setField('actions', arr => {
		arr = [...arr];
		const old = arr[idx];
		const n = { ...old };
		n[k] = v;
		arr[idx] = n;
		return arr;
	})
	console.log('actoins', actions)
	return <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
		<label>Действия на пуше:</label>
		<div>
			<button onClick={add}>+</button>
			<button onClick={drop}>сброс</button>
		</div>
		{actions.map(({ id, ...props }, idx) => <Item
			key={id}
			id={id}
			setField={changeIdx(idx)}
			remove={() => remove(idx)}
			{...props}
		/>)}
	</div>
}

function Item({ id, action, title, icon, setField, remove }) {
	const handler = k => ev => setField(k, ev.target.value);
	const reset = k => ev => setField(k, '');
	return <fieldset>
		<table>
			<tbody>
				<tr>
					<td>Action ID</td>
					<td>{id}</td>
					<td><button onClick={remove}>DEL</button></td>
				</tr>
				<tr>
					<td>Action Name</td>
					<td><input type='text' value={action} onChange={handler('action')} /></td>
					<td><button onClick={reset('action')}>RES</button></td>
				</tr>
				<tr>
					<td>Title</td>
					<td><input type='text' value={title} onChange={handler('title')} /></td>
					<td><button onClick={reset('title')}>RES</button></td>
				</tr>
				<tr>
					<td>Icon URL</td>
					<td><input type='text' value={icon} onChange={handler('icon')} /></td>
					<td><button onClick={reset('icon')}>RES</button></td>
				</tr>
			</tbody>
		</table>
	</fieldset>
}