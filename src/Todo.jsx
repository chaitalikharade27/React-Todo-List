import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

import "./Todo.css"

export default function Todo(){
let [todos,setTodos]=useState([{task:"sample taks",id:uuidv4(),isDone:false}]);
let [newTodo,setNewtodo]=useState("");

let addNewTodo=()=>{
    setTodos((prevTodos)=>{
        return [...prevTodos,{task:newTodo,id:uuidv4()}]
    });
    setNewtodo("");
};
let updateValue=(event)=>{
       setNewtodo(event.target.value);
}
let deleteTodo=(id)=>{4
   // console.log(`delete ${id}`);
  setTodos((prevTodos)=>{prevTodos.filter((todo)=>todo.id!=id)});
 }

 let upperCaseAll= ()=>{
   setTodos((prevTodos)=>
    prevTodos.map((todo)=>{
       return{
        ...todo,
        task:todo.task.toUpperCase()
       }
    }))
 }

 let updateOne=(id)=>{
    setTodos((prevTodos)=>
    prevTodos.map((todo)=>{
        if(todo.id==id){
            return{
                ...todo,
                task:todo.task.toUpperCase()
            }
        }
        else{
            return todo;
        }
    }))
 }

 let MarkDone=(isDone)=>{
    setTodos((prevTodos)=>
        prevTodos.map((todo)=>{
    if(isDone===false){
    return{
        ...todo,
        isDone:true,
        setStyle }}
        else{
            return todo;
        }} ))
 }

 let setStyle={
    textDecoration:"line-through",
 }
 

    return(
       <div className="Todolist">
        <input type="text" placeholder="Add your task" value={newTodo} onChange={updateValue}/><br /> <br />
        <button onClick={addNewTodo}> Add Task</button>
        <br /> <br /><br /><br />
        <hr />
            <h4>Tasks Todo</h4>

        <ul>
                {todos.map((todo)=>(
                     <li key={todo.id}>
                    <span style={{color:"white"}}>{todo.task}</span>
                    &nbsp; &nbsp;
                    <button onClick={()=>deleteTodo(todo.id)} className="mb-3">Delete</button>&nbsp; &nbsp;
                    <button onClick={()=>updateOne(todo.id)}>Update To UpperCase</button>&nbsp; &nbsp;
                    <button onClick={()=>MarkDone(todo.isDone)}>Mark as Done</button>
                  </li>
                       
                ))}
        </ul>
        <button onClick={upperCaseAll}>UpperCaseAll</button>
       </div>
    )
}