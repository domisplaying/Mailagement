import { Component, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/services/service.service';
import { mail } from 'src/app/models/mail';
import { purchases } from 'src/app/models/purchases';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {
  historyMail: any = [];
  historyPurchase: any = [];

  //mock data
  // userMailInfo!: mail[];
  // userPurchaseInfo!: purchases[];
  // currentUserId!: number;

  constructor(private serviceService: ServiceService) {
    this.serviceService.getHistory(sessionStorage.getItem("LoggedIn")!.toString(), "Mail").subscribe(
      historyMail => {
        this.historyMail = historyMail;
      });
    this.serviceService.getHistory(sessionStorage.getItem("LoggedIn")!.toString(), "Store").subscribe(
      historyPurchase => {
        this.historyPurchase = historyPurchase;
      });
    
   }

  ngOnInit(): void {
    // this.currentUserId = parseInt(sessionStorage.getItem("LoggedInUser")!);
    // this.userMailInfo = this.serviceService.getUserMail(this.currentUserId);
    // this.userPurchaseInfo = this.serviceService.getUserPurchases(this.currentUserId);
  }

}
