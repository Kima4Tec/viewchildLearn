import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class ChildComponent {
  sayHello() {
    console.log('Hello from Child Component!');
  }
}
