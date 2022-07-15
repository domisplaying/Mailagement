import { Injectable } from '@angular/core';
import { mail } from '../models/mail';
import { purchases } from '../models/purchases';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  userMailInfo: mail[] = [];
  userPurchaseInfo: purchases[] = [];

  private listOfMail: mail[] = [
    {
      id: 1,
      userId: 1,
      type: "Mail",
      date: "08/07/2022",
      receiverName: "Sariya",
      receiverAddress: "houseStreet",
      senderName: "Dominic",
      senderAddress: "Blk 244 Woodlands Avenue 3",
      price: 5
    },
    {
      id: 2,
      userId: 1,
      type: "Mail",
      date: "02/07/2022",
      receiverName: "Mummy",
      receiverAddress: "Blk 476 Yishun Avenue 12",
      senderName: "Dominic",
      senderAddress: "Blk 244 Woodlands Avenue 3",
      price: 5
    }
  ]

  private listOfPurchases: purchases[] = [
    {
      id: 1,
      userId: 1,
      type: "Purchase",
      date: "25/06/2022",
      items: ["Envelop", "Stamp"],
      quantity: [2, 4],
      receiverName: "Dominic",
      receiverAddress: "Blk 244 Woodlands Avenue 3",
      price: 9
    },
    {
      id: 2,
      userId: 1,
      type: "Purchase",
      date: "02/07/2022",
      items: ["Envelop", "Stamp"],
      quantity: [1, 10],
      receiverName: "Dominic",
      receiverAddress: "Blk 244 Woodlands Avenue 3",
      price: 11
    }
  ]

  constructor() { }

  getMail(): mail[] {
    return this.listOfMail;
  }
  getUserMail(id: number): mail[] {
    this.userMailInfo = []; //empty the array
    for (let i = 0; i < this.listOfMail.length; i++) {
      if (this.listOfMail[i].userId == id) {
        this.userMailInfo.push(this.listOfMail[i]);
      }
    }
    return this.userMailInfo;
  } 
  addMail(item: mail): void {
    this.listOfMail.push(item);
  }
  getPurchases(): purchases[] {
    return this.listOfPurchases;
  }
  getUserPurchases(id: number): purchases[] {
    this.userPurchaseInfo = []; //empty the array
    for (let i = 0; i < this.listOfPurchases.length; i++) {
      if (this.listOfPurchases[i].userId == id) {
        this.userPurchaseInfo.push(this.listOfPurchases[i]);
      }
    }
    return this.userPurchaseInfo;
  } 
  addPurchase(item: purchases): void {
    this.listOfPurchases.push(item);
  }
}
