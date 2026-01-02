import { Component } from '@angular/core';

@Component({
  selector: 'app-auth-layout',
  template: `
    <div class="auth-layout">
      <div class="auth-container">
        <div class="auth-brand">
          <h1>WinX</h1>
        </div>
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .auth-layout {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
    }
    
    .auth-container {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      width: 100%;
      max-width: 400px;
    }
    
    .auth-brand {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .auth-brand h1 {
      font-size: 2rem;
      font-weight: bold;
      margin: 0;
    }
  `]
})
export class AuthLayoutComponent {}
