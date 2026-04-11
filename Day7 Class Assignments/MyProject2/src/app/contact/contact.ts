import { Component } from '@angular/core';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-contact',
  imports: [MatFormFieldModule, MatInput, MatLabel],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {}
