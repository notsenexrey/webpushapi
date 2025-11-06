import { useEffect } from 'react';
import def from './def';
import register from '../lib/register';

export default function Main() {
	const { list } = def;
	useEffect(() => {
		register()
	}, [])
	return list.map(({ id, name, Component }) => <div key={id}>
		<h2>{name}</h2>
		<Component />
	</div>)
}