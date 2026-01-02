import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  searchQuery = '';
  cartItemCount$: Observable<number>;
  isLoggedIn$: Observable<boolean>;
  isMobileMenuOpen = false;

  navigationItems = [
    { label: 'Clothing', link: '/products', hasDropdown: true },
    { label: 'New Arrivals', link: '/products?new=true' },
    { label: 'Sale', link: '/products?sale=true' },
    { label: 'Men', link: '/products?gender=men' },
    { label: 'Women', link: '/products?gender=women' },
    { label: 'Children', link: '/products?gender=children' },
    { label: 'Brand', link: '/brands', hasDropdown: true }
  ];

  constructor(
    private router: Router,
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.cartItemCount$ = this.cartService.getCartItemCount();
    this.isLoggedIn$ = this.authService.isLoggedIn();
  }

  ngOnInit(): void {}

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], {
        queryParams: { search: this.searchQuery.trim() }
      });
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  onProfileClick(): void {
    this.router.navigate(['/user/profile']);
  }

  onCartClick(): void {
    this.router.navigate(['/cart']);
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
