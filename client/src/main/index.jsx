import def from './def';

export default function Main() {
	const { list } = def;
	return list.map(({ id, name, Component }) => <div key={id}>
		<h2>{name}</h2>
		<Component />
	</div>)
}