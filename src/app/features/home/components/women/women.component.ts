
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.model';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-women',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './women.component.html',
  styleUrl: './women.component.scss'
})
export class WomenComponent implements OnInit{
   @ViewChild('scrollContainer', { read: ElementRef }) scrollContainer!: ElementRef;

   scrollLeftNew(container: HTMLElement) {
  container.scrollBy({ left: -250, behavior: 'smooth' });
}

scrollRightNew(container: HTMLElement) {
  container.scrollBy({ left: 250, behavior: 'smooth' });
}

  scrollLeft() {
    this.scrollContainer.nativeElement.scrollBy({ left: -220, behavior: 'smooth' });
  }

  scrollRight() {
    this.scrollContainer.nativeElement.scrollBy({ left: 220, behavior: 'smooth' });
  }

   categories = [
    'ALL CATEGORIES',
    'CRAVATS',
    'SCARVES',
    'BOTTOM',
    'T-SHIRT',
    'ACCESSORIES'
  ];

  selectedCategory = 'ALL CATEGORIES';

  products = [
    { name: 'T-Shirt 1', category: 'T-SHIRT', image: 'https://veirdo.in/cdn/shop/files/3_3_3c4026d4-f34f-4ede-8fb0-43ff72c4a685.jpg?v=1754544035',price: 1299 ,oldprice:"$400"},
    { name: 'T-Shirt 2', category: 'T-SHIRT', image: 'https://veirdo.in/cdn/shop/files/b_0119493a-9927-4550-8323-baefe5f625c0.jpg?v=1754546713' ,price: 1299 ,oldprice:"$400"},
    { name: 'T-Shirt 3', category: 'T-SHIRT', image: 'assets/images/mens/Best Sellers1.jpg',price: 1299 },
    { name: 'T-Shirt 4', category: 'T-SHIRT', image: 'assets/images/mens/Best Sellers2.jpg' ,price: 1299},
    { name: 'T-Shirt 5', category: 'SCARVES', image: 'assets/images/mens/Best Sellers 3.jpg' ,price: 1299},
    { name: 'T-Shirt 6', category: 'SCARVES', image: 'assets/images/mens/Best Sellers 4.jpg' ,price: 1299},
    { name: 'T-Shirt 7', category: 'CRAVATS', image: 'assets/images/mens/Best Sellers 5.jpg',price: 1299 },
    { name: 'T-Shirt 8', category: 'CRAVATS', image: 'assets/images/mens/Best Sellers6.jpg' ,price: 1299},
    { name: 'T-Shirt 9', category: 'ACCESSORIES', image: 'assets/images/mens/Best Sellers1.jpg',price: 1299 },
    { name: 'T-Shirt 10', category: 'ACCESSORIES', image: 'assets/images/mens/Best Sellers2.jpg',price: 1299 }
  ]


productss = [
  { name: 'T-SHIRT', url:'assets/images/mens/Best Sellers1.jpg' , type: 'video', price: '$25' },
  { name: 'T-SHIRT', url: 'assets/images/mens/Best Sellers2.jpg', type: 'video', price: '$30' },
  { name: 'T-SHIRT', url: 'assets/images/mens/Best Sellers 3.jpg', type: 'video', price: '$45' },
  { name: 'T-SHIRT', url: 'assets/images/mens/Best Sellers 4.jpg', type: 'video', price: '$50' },
  { name: 'T-SHIRT', url: 'assets/images/mens/Best Sellers 5.jpg', type: 'video', price: '$42' },
];


  get filteredProducts() {
    if (this.selectedCategory === 'ALL CATEGORIES') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  
  featuredProducts$!: Observable<Product[]>;
  newArrivals$!: Observable<Product[]>;
  saleProducts$!: Observable<Product[]>;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    console.log('Loading products...');
    this.featuredProducts$ = this.productService.getFeaturedProducts(4);
    this.newArrivals$ = this.productService.getNewArrivals(4);
    this.saleProducts$ = this.productService.getSaleProducts(4);
    
    // Debug API calls
    this.featuredProducts$.subscribe(
      products => console.log('Featured products loaded:', products),
      error => console.error('Error loading featured products:', error)
    );
  }

  getProductImageUrl(product: Product): string {
    return product.images.length > 0 ? product.images[0].url : 'https://via.placeholder.com/400x400/f5f5f5/666666?text=No+Image';
  }

  getProductImageAlt(product: Product): string {
    return product.images.length > 0 && product.images[0].alt ? product.images[0].alt : product.name;
  }
}
