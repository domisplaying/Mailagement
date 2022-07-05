import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LogInComponent } from './components/log-in/log-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { HistoryComponent } from './components/history/history.component';
import { SendMailComponent } from './components/send-mail/send-mail.component';
import { OnlineStoreComponent } from './components/online-store/online-store.component';
import { UsersComponent } from './components/users/users.component';
import { FeedbackComponent } from './components/feedback/feedback.component';

const routes: Routes = [
  {path: '', component: LogInComponent},
  {path: 'login', component: LogInComponent},
  {path: 'signup', component: SignUpComponent},
  {path: 'history', component: HistoryComponent},
  {path: 'sendMail', component: SendMailComponent},
  {path: 'onlineStore', component: OnlineStoreComponent},
  {path: 'users', component: UsersComponent},
  {path: 'feedback', component: FeedbackComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
