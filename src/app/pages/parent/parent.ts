import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ChildComponent } from '../../components/child/child';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements AfterViewInit {
  @ViewChild('myInput', { static: true }) myInput!: ElementRef;
  @ViewChild(ChildComponent) child!: ChildComponent;

  callChild() {
    this.child.sayHello();
  }

  ngAfterViewInit() {
    // this.myInput.nativeElement.focus();
    console.log(this.myInput);
  }
  focusInput() {
    this.myInput.nativeElement.focus();
    console.log(this.myInput.nativeElement.value);
  }
}
