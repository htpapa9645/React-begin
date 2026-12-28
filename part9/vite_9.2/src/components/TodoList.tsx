// import Checkbox from "./html/Checkbox";
// import Button from "./html/Button";
// import SvgClose from "./svg/SvgClose";
// import SvgPencil from "./svg/SvgPencil";

// export default function TodoList() {
//     return (
//        <ul className="todo__list">
//             {/* <!-- 할 일 목록이 없을 때 --> */}
//             <li className="todo__item todo__item--empty">
//                 <p className="todo__text--empty">There are no registered tasks</p>
//             </li>
//             {/* <!-- 할 일 목록이 있을 때 --> */}
//             {/* <!-- 할 일이 완료되면 .todo__item--complete 추가 --> */}
//             <li className="todo__item todo__item--complete">
//                 <Checkbox parentClassName="todo__checkbox-group" type="checkbox" className="todo__checkbox" checked>
//                 Eat Breakfast
//                 </Checkbox>
//                 {/* <!-- 할 일을 수정할 때만 노출 (.todo__checkbox-group은 비노출) --> */}
//                 {/* <!-- <input type="text" class="todo__modify-input" /> --> */}
//                 <div className="todo__button-group">
//                     <Button className="todo__action-button">
//                         <SvgPencil />
//                     </Button>
//                     <Button className="todo__action-button">
//                         <SvgClose />
//                     </Button>
//                 </div>
//             </li>
//         </ul>
//     );
// }


import TodoListItem from "./TodoListItem";
import TodoListItemEmpty from "./TodoListItemEmpty";

export default function TodoList( { todos, toggleTodo, deleteTodo, } 
                                 : { todos : Todo[]; 
                                     toggleTodo: (id:number) => void;
                                     deleteTodo: (id:number) => void; 
                                   }
                                ) {
    return (
        <ul className="todo__list">
            {/* 할 일 목록이 없는 경우 */}
            {todos.length === 0 && <TodoListItemEmpty />}
            
            {/* 할 일 목록이 있는 경우 */}
            {todos.length > 0 && todos.map((todo) => 
                <TodoListItem key={todo.id} 
                              todo={todo} 
                              toggleTodo={toggleTodo} 
                              deleteTodo={deleteTodo} />)}
        </ul>
    );
}