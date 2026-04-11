import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';
@Component({
  selector: 'app-displayuser',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './displayuser.html',
  styleUrl: './displayuser.css',
})
export class Displayuser {

  userService = inject(UserService);

  users: any[] = [];

  ngOnInit() {
    this.users = this.userService.getUsers();
  }
}