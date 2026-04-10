import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  standalone: true,
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  @Input() nameGiven: string = ''

  @Output() data = new 
  EventEmitter<string>();  

  sendData() {
    this.data.emit("Hello from Child ");  
}
}