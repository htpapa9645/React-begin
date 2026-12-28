// import SvgPencil from "./components/svg/SvgPencil";
// import SvgClose from "./components/svg/SvgClose";
// import Button from "./components/html/Button";
// import Input from "./components/html/Input";
// import Checkbox from "./components/html/Checkbox";

// export default function App() {
//   return (
//      <div className="todo">
//       <h1 className="todo__title">Todo List</h1>
//       <p className="todo__subtitle">Please enter your details to continue.</p>
//       {/* <!-- 할 일 등록 --> */}
//       <form className="todo__form">
//         <div className="todo__editor">
//           <Input type="text" className="todo__input" placeholder="Enter Todo List" />
//           <Button className="todo__button" type="submit">Add</Button>
//         </div>
//       </form>
//       {/* <!-- 할 일 목록 --> */}
//       <ul className="todo__list">
//         {/* <!-- 할 일 목록이 없을 때 --> */}
//         <li className="todo__item todo__item--empty">
//           <p className="todo__text--empty">There are no registered tasks</p>
//         </li>
//         {/* <!-- 할 일 목록이 있을 때 --> */}
//         {/* <!-- 할 일이 완료되면 .todo__item--complete 추가 --> */}
//         <li className="todo__item todo__item--complete">
//           <Checkbox parentClassName="todo__checkbox-group" type="checkbox" className="todo__checkbox" checked>
//             Eat Breakfast
//           </Checkbox>
//           {/* <!-- 할 일을 수정할 때만 노출 (.todo__checkbox-group은 비노출) --> */}
//           {/* <!-- <input type="text" class="todo__modify-input" /> --> */}
//           <div className="todo__button-group">
//             <Button className="todo__action-button">
//               <SvgPencil />
//             </Button>
//             <Button className="todo__action-button">
//               <SvgClose />
//             </Button>
//           </div>
//         </li>
//       </ul>
//     </div>
//   );
// }

import { useState } from "react";
import TodoEditor from "./components/TodoEditor";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const addTodo = (title: string) => {
    setTodos((todos) => [
      ...todos,
      {
        id: new Date().getTime(), // 고유 ID
        title,
        done: false,
      },
    ]);
  };

  const toggleTodo = (id : number) => {
    setTodos((todos) => 
      todos.map((todo) => 
        todo.id === id ? {...todo, done: !todo.done} : todo
      ) // 여기에 세미콜론(;)을 찍으면 에러 발생. setTodos() 함수 호출의 인자위치이기 때문 ex) console.log(123;)
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };

  return(
    <div className="todo">
      <TodoHeader />
      {/* 할 일 등록 */}
      <TodoEditor addTodo={addTodo} />
      {/* 할 일 먹록 */}
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}
