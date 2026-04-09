import { Component } from '@angular/core';


@Component({
  selector: 'app-comp1',
  imports: [],
  templateUrl: './comp1.html',
  styleUrl: './comp1.css',
})
export class Comp1 {
  name:string = "Arya Vajpai"
  style:string = `colour: red;`
  isHidden:boolean = false;
  click(){
    console.log(this.isHidden);
    this.isHidden=!this.isHidden
  }

  inputValChange(str:string){
    console.log(str)
  }
}
