import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

import { LogInComponent } from './components/log-in/log-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { HistoryComponent } from './components/history/history.component';
import { UsersComponent } from './components/users/users.component';
import { ServiceComponent } from './components/service/service.component';
import { UpdatesComponent } from './components/updates/updates.component';
import { ProfileComponent } from './components/profile/profile.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';

const routes: Routes = [
  {path: '', component: LogInComponent},
  {path: 'login', component: LogInComponent},
  {path: 'signup', component: SignUpComponent},
  {path: 'history', component: HistoryComponent, canActivate: [AuthGuard],
    data: {permission: {only: ["user", "admin"]}}},
  {path: 'service', component: ServiceComponent, canActivate: [AuthGuard],
    data: {permission: {only: ["user", "admin"]}}},
  {path: 'users', component: UsersComponent, canActivate: [AuthGuard],
    data: {permission: {only: ["admin"]}}},
  {path: 'updates', component: UpdatesComponent, canActivate: [AuthGuard],
   data: {permission: {only: ["admin"]}}},
  {path: 'profile', component: ProfileComponent, canActivate: [AuthGuard],
    data: {permission: {only: ["user", "admin"]}}},
  {path: 'details/:id', component: UserDetailsComponent},
  {path: 'unauthorized', component: UnauthorizedComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
