function Item({ item }) {
  return (
    <li className="item">
      <span>{item.name}</span>
      <span>{item.category}</span>
    </li>
  );
}

export default Item;