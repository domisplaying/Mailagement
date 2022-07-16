import { Injectable } from '@angular/core';
import { myUser } from '../models/myUser';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  changeIndex!: number;
  currentRole!: string;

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
  getUserId(username: string, password: string): any {
    for (let i = 0; i < this.listOfUsers.length; i++) {
      if (this.listOfUsers[i].username == username && this.listOfUsers[i].password == password) {
        return this.listOfUsers[i].id;
      }
    }
  }
  getSpecificUser(userId: number): any {
    for (let i = 0; i < this.listOfUsers.length; i++) {
      if (this.listOfUsers[i].id == userId) {
        return this.listOfUsers[i];
      }
    }
  }
  addUser(item: myUser): void {
    this.listOfUsers.push(item);
  }
  updateUser(userId: number, item: myUser): void {
    this.changeIndex = this.listOfUsers.map(object => object.id).indexOf(userId);
    this.listOfUsers[this.changeIndex] = item;
  }
  changeRole(userId: number): void {
    this.changeIndex = this.listOfUsers.map(object => object.id).indexOf(userId);
    this.currentRole = this.listOfUsers[this.changeIndex].roles;
    if (this.currentRole == "user") {
      this.listOfUsers[this.changeIndex].roles = "admin";
    }
    else {
      this.listOfUsers[this.changeIndex].roles = "user";
    }
  }
  deleteUser(userId: number) {
    this.changeIndex = this.listOfUsers.map(object => object.id).indexOf(userId);
    this.listOfUsers.splice(this.changeIndex);
  }
}
