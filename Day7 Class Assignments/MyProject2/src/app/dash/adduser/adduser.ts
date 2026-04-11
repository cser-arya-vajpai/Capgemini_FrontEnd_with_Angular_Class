import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
@Component({
  selector: 'app-adduser',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './adduser.html',
  styleUrl: './adduser.css',
})
export class Adduser {

  userService = inject(UserService);

  name = '';
  role = '';
  image = '';

  handleSubmit() {
    const userData = {
      name: this.name,
      role: this.role,
      image: this.image
    };

    this.userService.addUser(userData);
    console.log("User Added:", userData);

    // clear inputs
    this.name = '';
    this.role = '';
    this.image = '';
  }
}