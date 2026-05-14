import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  @ViewChild('todoItem') todoItem!: ElementRef;
  @ViewChild('isCompleted') isCompleted!: ElementRef;

  @Input() edittodoobj!: Itodo;
  @Output() emitnewtodoItem: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitupdateTodoItem: EventEmitter<Itodo> = new EventEmitter<Itodo>();




  isInEditMode: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  onaddTodo() {
    let todoObj: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value === 'true' ? true : false,
      todoId: Date.now().toString()
    }

    this.emitnewtodoItem.emit(todoObj);
    console.log(todoObj);

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['edittodoobj']) {

      this.isInEditMode = true;

      // PATCH DATA
      this.todoItem.nativeElement.value = this.edittodoobj.todoItem;
      this.isCompleted.nativeElement.value = this.edittodoobj.isCompleted

    }
  }

  onupdateTodo(){
    let updatetodoObj:Itodo={
      todoItem:this.todoItem.nativeElement.value,
      isCompleted:this.isCompleted.nativeElement.value === 'true' ? true : false,
      todoId:this.edittodoobj.todoId
    }
    this.emitnewtodoItem.emit(updatetodoObj);
  }
}