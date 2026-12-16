import { useState } from "react";
import Button from "./html/Button";
import Input from "./html/Input";

export default function TodoEditor( { addTodo , } : { addTodo : (title: string) => void; }){
    const [text, setText] = useState(''); // text 상태 정의, 초깃값 빈 문자열
    return (
        <form className="todo__form">
            <div className="todo__editor">
                <Input type="text" className="todo__input" placeholder="Enter Todo List" 
                // 입력 값을 text 상태와 연결, onChange 이벤트 발생시 setText() 호출
                value={text} onChange={(e) => setText(e.target.value)} />
                <Button className="todo__button" type="submit">추가</Button>
            </div>
        </form>
    );
}
