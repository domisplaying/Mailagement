import { Injectable } from '@angular/core';
import { myUser } from '../models/myUser';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private listOfUsers: myUser[] = [
    {
      id: 1,
      username: "domisplaying",
      address: "MyHouse",
      password: "password",
      firstName: "Dominic",
      lastName: "Frias",
      email: "dominic.frias@gmail.com",
      roles: "user"
    },
    {
      id: 2,
      username: "Sariya",
      address: "houseStreet",
      password: "IAMSARIYA",
      firstName: "Sariya",
      lastName: "Cho",
      email: "sariya@gmail.com",
      roles: "admin"
    }
  ];

  constructor() { }

  getUsers(): myUser[] {
    return this.listOfUsers;
  }

  addUser(item: myUser): void {
    this.listOfUsers.push(item);
  }
}
