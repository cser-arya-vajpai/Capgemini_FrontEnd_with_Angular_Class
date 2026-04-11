import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatTable, MatCell, MatHeaderCell, MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-home',
  imports: [MatTableModule, MatButton],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  data = [{
    id: 1,
    name: "Arya",
    age: 21,
    qualification: "Graduate"
  },
  {
    id: 2,
    name: "Arjun",
    age: 25,
    qualification: "Post-Graduate"
  },
  {
    id: 3,
    name: "Matt",
    age: 23,
    qualification: "Graduate"
  },
]
displayedColumns: string[] = ['id', 'name', 'age', 'qualification'];
}
