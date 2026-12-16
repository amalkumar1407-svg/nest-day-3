import { Component } from '@angular/core';
import { Accordin } from '../accordin/accordin';
import { Carousel } from '../carousel/carousel';

@Component({
  imports: [Accordin, Carousel],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
