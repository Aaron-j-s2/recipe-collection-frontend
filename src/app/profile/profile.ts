import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Header } from "../header/header";

@Component({
  selector: 'app-profile',
  imports: [Footer, Header],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

}
