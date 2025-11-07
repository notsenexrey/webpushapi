import Item from "./item"

export default function List({ data, content }) {
	if (!data.length) return <strong>Пусто...</strong>
	return <ul>
		{data.map(o => <Item key={o._id} {...o} content={content} />)}
	</ul>
}