import { Component } from '@angular/core';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-viewrecipe',
  imports: [Header, Footer],
  templateUrl: './viewrecipe.html',
  styleUrl: './viewrecipe.css'
})
export class Viewrecipe {

}
