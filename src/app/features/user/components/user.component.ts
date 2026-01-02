import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  template: `
    <div class="container">
      <h1>User Profile</h1>
      <p>User management coming soon...</p>
    </div>
  `,
  styles: [`
    .container {
      padding: 2rem;
      text-align: center;
    }
  `]
})
export class UserComponent {}
