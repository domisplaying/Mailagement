import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainPageBodyComponent } from './components/main-page-body/main-page-body.component';
import { LogInComponent } from './components/log-in/log-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { HistoryComponent } from './components/history/history.component';
import { SendMailComponent } from './components/send-mail/send-mail.component';
import { OnlineStoreComponent } from './components/online-store/online-store.component';

const routes: Routes = [
  {path: '', component: MainPageBodyComponent},
  {path: 'login', component: LogInComponent},
  {path: 'signup', component: SignUpComponent},
  {path: 'history', component: HistoryComponent},
  {path: 'sendMail', component: SendMailComponent},
  {path: 'onlineStore', component: OnlineStoreComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
