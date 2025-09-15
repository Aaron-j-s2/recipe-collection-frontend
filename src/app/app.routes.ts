import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Recipes } from './recipes/recipes';
import { Viewrecipe } from './viewrecipe/viewrecipe';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Profile } from './profile/profile';
import { Register } from './register/register';
import { Login } from './login/login';

export const routes: Routes = [
      {path:'',component:Home},
       {path:'recipes',component:Recipes},
        {path:'viewrecipes',component:Viewrecipe},
         {path:'about',component:About},
         {path:'contact',component:Contact},
         {path:'profile',component:Profile},
          {path:'register',component:Register},
           {path:'login',component:Login},

];
