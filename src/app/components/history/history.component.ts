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
  userMailInfo!: mail[];
  userPurchaseInfo!: purchases[];
  currentUserId!: number;

  constructor(private serviceService: ServiceService) { }

  ngOnInit(): void {
    this.currentUserId = parseInt(sessionStorage.getItem("LoggedInUser")!);
    this.userMailInfo = this.serviceService.getUserMail(this.currentUserId);
    this.userPurchaseInfo = this.serviceService.getUserPurchases(this.currentUserId);
  }

}
