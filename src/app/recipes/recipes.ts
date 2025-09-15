import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [Header, Footer, RouterLink],
  templateUrl: './recipes.html',
  styleUrls: ['./recipes.css']
})
export class Recipes {

}
