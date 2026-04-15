import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Menu} from './menu/menu'
import { Banner } from './banner/banner';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu, Banner, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('site-loja');
}
