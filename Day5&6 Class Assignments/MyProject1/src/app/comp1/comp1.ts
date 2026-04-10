import { Component, inject, OnInit } from '@angular/core';
import { ChildComponent } from "../child-component/child-component";
import { ChildComponentTwo } from "../child-component-two/child-component-two";
import { NgClass, NgForOf } from "@angular/common";
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-comp1',
  standalone: true,
  imports: [ChildComponent, ChildComponentTwo, NgClass, NgStyle, NgForOf],
  templateUrl: './comp1.html',
  styleUrl: './comp1.css',

})
export class Comp1{
  // name:string = "Arya Vajpai"
  // style:string = `colour: red;`
  // isHidden:boolean = false;
  // click(){
  //   console.log(this.isHidden);
  //   this.isHidden=!this.isHidden
  // }

  // inputValChange(str:string){
  //   console.log(str);
  // }

  // names:string = "This is a name given from parent"
  // d : string = ""
  // handleData(data:any){
  //   this.d=data
  //   console.log(data);
  // }

  applyClass:boolean = false
  shouldApply(){
    this.applyClass=!this.applyClass
  }

  applyStyle: boolean = false;

toggleStyle() {
  this.applyStyle = !this.applyStyle;
}

arr: number[] = [1,2,3]

// test = inject(Test)
// nameArr : string[]=[]

}
