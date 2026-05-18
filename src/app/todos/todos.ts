import { Component, inject, OnInit,signal } from '@angular/core';
import { TodosServices } from '../services/todos';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { TodoItems } from '../components/todo-items/todo-items';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';

@Component({
  selector: 'app-todos',
  imports: [TodoItems, FormsModule, FilterTodosPipe],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos implements OnInit {
  todoService = inject(TodosServices);
  todoItems = signal<Array<Todo>>([])
  searchTerm = signal('');

  ngOnInit(): void {
    // Initialization logic here
    this.todoService.getTodosFromApi()
    .pipe(
      catchError((err)=>{
        console.log('Error fetching todos:', err);
        throw err; // Rethrow the error after logging
      })
    )
    .subscribe((todos) =>{
      this.todoItems.set(todos);
    });
  }

  updateTodoList(updatedTodo: Todo) {
    this.todoItems.update((todos) => {
      return todos.map(todo =>{
        if(todo.id === updatedTodo.id){
          return {
            ...todo,
            completed: !todo.completed
          }
        }
        return todo;
      })
    })
  }  
}
