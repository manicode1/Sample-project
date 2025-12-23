import { Component } from '@angular/core';
import { Registration } from "./registration/registration";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [Registration,RouterOutlet],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

}
