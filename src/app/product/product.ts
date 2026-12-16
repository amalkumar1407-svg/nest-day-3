import { Component } from '@angular/core';
import { Card } from '../card/card';
import { Api } from '../api';
import { ChangeDetectorRef } from '@angular/core';
import { About } from '../about/about';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Card, About, RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  cards: any[] = [];
  constructor(private api_service: Api,private cdr: ChangeDetectorRef) {}
    ngOnInit() {
      this.api_service.getproducts().subscribe((res:any) => {
        this.cards = res;
        this.cdr.detectChanges();
      });
  }
}
