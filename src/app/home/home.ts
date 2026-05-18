import { Component,signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from "../components/counter/counter";

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homeMessage = signal('Hello, Angular!');

  keyUpHandler(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    this.homeMessage.set(input.value);
  }
}
