import { Injectable } from '@angular/core';
import { mail } from '../models/mail';
import { purchases } from '../models/purchases';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  userMailInfo: mail[] = [];
  userPurchaseInfo: purchases[] = [];
  removeTemporarily!: any;
  latestId!: number;

  private listOfMail: mail[] = [
    {
      id: 1,
      userId: 1,
      type: "Mail",
      date: "08/07/2022",
      receiverName: "Sariya",
      receiverAddress: "Blk 476 Yishun Avenue 12 #01-002 Singapore 364555",
      senderName: "Dominic",
      senderAddress: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
      price: 5
    },
    {
      id: 2,
      userId: 1,
      type: "Mail",
      date: "02/07/2022",
      receiverName: "King of Hearts",
      receiverAddress: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
      senderName: "Dominic",
      senderAddress: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
      price: 5
    },
    {
      id: 3,
      userId: 3,
      type: "Mail",
      date: "02/07/2022",
      receiverName: "Dominic",
      receiverAddress: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
      senderName: "King of Hearts",
      senderAddress: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
      price: 5
    },
    {
      id: 4,
      userId: 3,
      type: "Mail",
      date: "02/07/2022",
      receiverName: "Sariya",
      receiverAddress: "Blk 476 Yishun Avenue 12 #01-002 Singapore 364555",
      senderName: "King of Hearts",
      senderAddress: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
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
      receiverAddress: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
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
      receiverAddress: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
      price: 11
    },
    {
      id: 3,
      userId: 3,
      type: "Purchase",
      date: "05/07/2022",
      items: ["Envelop", "Stamp"],
      quantity: [20, 10],
      receiverName: "Mr King",
      receiverAddress: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
      price: 30
    },
    {
      id: 4,
      userId: 3,
      type: "Purchase",
      date: "08/07/2022",
      items: ["Envelop", "Stamp"],
      quantity: [2, 10],
      receiverName: "Mr King",
      receiverAddress: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
      price: 12
    }
  ]

  constructor(private http: HttpClient) { }

  url: string = "http://localhost:3000/api/services";
  urlHistory: string = "http://localhost:3000/api/history";

  insertMail(username: string, type: string, date: string, receiverName: string, receiverAddress: string,
    senderName: string, senderAddress: string, price: number) {
      return this.http.post<any[]>(this.url, { "username": username, "type": type, "date": date,
        "receiverName": receiverName, "receiverAddress": receiverAddress, "senderName": senderName,
        "senderAddress": senderAddress, "price": price});
  }

  insertPurchase(username: string, type: string, date: string, items: Array<string>, 
    quantity: Array<number>, receiverName: string, receiverAddress: string, price: number) {
      return this.http.post<any[]>(this.url, { "username": username, "type": type, "date": date,
        "items": items, "quantity": quantity, "receiverName": receiverName, "receiverAddress": receiverAddress, "price": price });
  }

  getHistory(username: string, type: string) {
    return this.http.post<any[]>(this.urlHistory, {
      'username': username,
      'type': type
    });
  }
  
  //mock data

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
  getLatestMailId(): number {
    this.removeTemporarily = this.listOfMail.pop()!;
    this.latestId = this.removeTemporarily.id;
    this.listOfMail.push(this.removeTemporarily);
    return this.latestId;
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
  getLatestPurchaseId(): number {
    this.removeTemporarily = this.listOfPurchases.pop()!;
    this.latestId = this.removeTemporarily.id;
    this.listOfPurchases.push(this.removeTemporarily);
    return this.latestId;
  } 
  addPurchase(item: purchases): void {
    this.listOfPurchases.push(item);
  }
}
