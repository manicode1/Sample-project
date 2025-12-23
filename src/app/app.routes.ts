import { Routes } from '@angular/router';
import { User } from './user/user';
import { Registration } from './user/registration/registration';
import { Login } from './user/login/login';
import { Dashboard } from './dashboard/dashboard';
import { UserReport } from './dashboard/user-report/user-report';
export const routes: Routes = [
  {
    path: '', 
    component: User,
      
    children: [
      
        {path: 'registration', component: Registration},
        {path: 'login', component: Login},
    ]
  },
  {path:'dashboard',component:Dashboard,
    children: [
      { path: 'user-report', component: UserReport }
    ]
  }
  
];
