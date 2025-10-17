import { useMemo } from "react";
import { useSelector } from "react-redux";
import TodoItems from "./TodoItems";

const List = () => {
  const filterTodos = useSelector((state) => state.todos);
  const filter = useSelector((state) => state.filter);
  const search = useSelector((state) => state.search);

  const filteredTodos = useMemo(() => {
    return filterTodos.filter((todo) => {
      const matchFilter =
        filter === 'ALL' ||
        (filter === 'COMPLETED' && todo.completed) ||
        (filter === 'INCOMPLETE' && !todo.completed);

      // Case-sensitive search without lowercase
      const matchSearch =
        !search || (todo.text || '').includes(search);

      return matchFilter && matchSearch;
    });
  }, [filterTodos, filter, search]);

  return (
    <ul>
      {filteredTodos.map((todo, i) => (
        <TodoItems key={i} todo={todo} index={i} />
      ))}
    </ul>
  );
};

export default List;