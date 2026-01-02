import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-layout',
  template: `
    <div class="admin-layout">
      <header class="admin-header">
        <div class="container">
          <h1>WinX Admin</h1>
        </div>
      </header>
      <main class="admin-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-layout {
      min-height: 100vh;
      background: #f5f5f5;
    }
    
    .admin-header {
      background: #000;
      color: white;
      padding: 1rem 0;
    }
    
    .admin-content {
      padding: 2rem 0;
    }
  `]
})
export class AdminLayoutComponent {}
