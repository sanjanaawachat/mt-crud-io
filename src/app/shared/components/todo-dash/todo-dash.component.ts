import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-dash',
  templateUrl: './todo-dash.component.html',
  styleUrls: ['./todo-dash.component.scss']
})
export class TodoDashComponent implements OnInit {
  editTodo!:Itodo;
todoArr:Array<Itodo>= [
  {
    todoId: '1',
    todoItem: 'Learn HTML',
    isCompleted: false
  },
  {
    todoId: '2',
    todoItem: 'Learn CSS',
    isCompleted: true
  },
  {
    todoId: '3',
    todoItem: 'Learn Bootstrap',
    isCompleted: false
  },
  {
    todoId: '4',
    todoItem: 'Learn TypeScript',
    isCompleted: true
  },
  {
    todoId: '5',
    todoItem: 'Learn Angular',
    isCompleted: false
  }
];
  todoItem: any;
  isCompleted: any;
  constructor() { }

  ngOnInit(): void {
  }
getNewTodo(todo: Itodo){
this.todoArr.push(todo);
}

  getEditTodoObj(todo: Itodo) {

    this.editTodo = todo;

  }
getRemoveTodo(id:string){
    let getIndex = this.todoArr.findIndex(t => t.todoId === id);
    this.todoArr.splice(getIndex, 1);
}
getUpdateTodo(todo: Itodo){
    let getIndex = this.todoArr.findIndex(t => t.todoId === todo.todoId);
    this.todoArr[getIndex] = todo;
}

}