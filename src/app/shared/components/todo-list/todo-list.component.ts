import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input() gettodolist!: Array<Itodo>;
  @Output() getremovetodo: EventEmitter<string> = new EventEmitter<string>();
@Output() getEdittodo: EventEmitter<Itodo> =
new EventEmitter<Itodo>();

  constructor() { }

  ngOnInit(): void {
  }

  onEdit(todo: Itodo) {
this.getEdittodo.emit(todo)

  }
  onRemoveTodo(removeId: string) {
    this.getremovetodo.emit(removeId);
  }
}
