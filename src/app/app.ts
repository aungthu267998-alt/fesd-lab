import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  message: string = "";
  name: string = "";

  sayHello() {
    this.message = "Hello! You clicked the button 🚀";
  }

}