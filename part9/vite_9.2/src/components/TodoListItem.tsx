import { useState } from "react";
import Button from "./html/Button";
import Checkbox from "./html/Checkbox";
import SvgClose from "./svg/SvgClose";
import SvgPencil from "./svg/SvgPencil";

import Input from "./html/Input";

export default function TodoListItem({todo, toggleTodo, deleteTodo } 
                                        : {
                                            todo : Todo; 
                                            toggleTodo: (id: number) => void;
                                            deleteTodo: (id: number) => void;
                                        }) {
    const [isModify, setIsModify] = useState(false); // 수정 모드 여부를 판단하는 상태
    const [modifyTitle, setModifyTitle] = useState(''); // 수정할 내용을 담는 상태

    return(
        // {/* <!-- 할 일이 완료되면 .todo__item--complete 추가 --> */}
        <li className={`todo__item ${todo.done && 'todo__item--complete'}`}>
            {!isModify && ( 
                <Checkbox parentClassName="todo__checkbox-group" 
                        type="checkbox" 
                        className="todo__checkbox"
                        checked={todo.done} 
                        onChange={() => toggleTodo(todo.id)}
                >
                {todo.title}
                </Checkbox>
            )}
            {isModify && (
                {/* <!-- 할 일을 수정할 때만 노출 (.todo__checkbox-group은 비노출) --> */}
                <Input type="text" class="todo__modify-input" 
                    value={modifyTitle} onChange={(e) => setModifyTitle(e.target.value)} />
            )}

            <div className="todo__button-group">
                <Button className="todo__action-button">
                    <SvgPencil />
                </Button>
                <Button className="todo__action-button" onClick={() => deleteTodo(todo.id)}>
                    <SvgClose />
                </Button>
            </div>
        </li>
    );
}