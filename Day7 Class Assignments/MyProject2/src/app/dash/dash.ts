import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from "@angular/router";

@Component({
  selector: 'app-dash',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  standalone: true,
  templateUrl: './dash.html',
  styleUrl: './dash.css',
})
export class Dash {
  route = inject(Router)
  navigateToHome(){
    this.route.navigateByUrl("")
  }
}
