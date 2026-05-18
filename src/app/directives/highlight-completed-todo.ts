import { Directive, input, effect, inject, ElementRef } from '@angular/core';

@Directive({
  selector: '[appHighlightCompletedTodo]',
})
export class HighlightCompletedTodo {

  isCompleted = input(false);
  el = inject(ElementRef);

  constructor() {}

  stylesEffect = effect(() => {
    if (this.isCompleted()) {
      // Apply some effect when the todo is completed
      this.el.nativeElement.style.backgroundColor = 'lightgrey';
      this.el.nativeElement.style.textDecoration = 'line-through';
      this.el.nativeElement.style.color = '#6c755d';
    } else{
      this.el.nativeElement.style.backgroundColor = 'white';
      this.el.nativeElement.style.textDecoration = 'none';
      this.el.nativeElement.style.color = '#000';
    }
  })
}
