import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordin } from './accordin/accordin';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { About } from './about/about';
import { Services } from './services/services';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';


@Component({
  imports: [Navbar, Footer, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',  
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('blah');
}
