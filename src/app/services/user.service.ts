import { Injectable } from '@angular/core';
import { myUser } from '../models/myUser';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  changeIndex!: number;
  currentRole!: string;
  removeTemporarily!: myUser;
  latestId!: number;

  private listOfUsers: myUser[] = [
    {
      id: 1,
      username: "domisplaying",
      address: "Blk 244 Woodlands Avenue 3 #12-655 Singapore 692545",
      password: "password",
      firstName: "Dominic",
      lastName: "Frias",
      email: "dominic.frias@gmail.com",
      roles: "user"
    },
    {
      id: 2,
      username: "Sariya",
      address: "Blk 476 Yishun Avenue 12 #01-002 Singapore 364555",
      password: "IAMSARIYA",
      firstName: "Sariya",
      lastName: "Cho",
      email: "sariya@gmail.com",
      roles: "admin"
    },
    {
      id: 3,
      username: "King of Hearts",
      address: "Blk 874 Canberra Avenue 15 #08-252 Singapore 782540",
      password: "IAMKing",
      firstName: "Bobby",
      lastName: "Poppot",
      email: "king@gmail.com",
      roles: "user"
    }
  ];

  constructor(private http: HttpClient) { }

  url: string = "http://localhost:3000/api/users";
  urlRoles: string = "http://localhost:3000/api/roles";

  getProfile(username: string) {
    return this.http.post<any[]>(this.url, {
      'username': username
    });
  }

  getAllUsers() {
    return this.http.get<any[]>(this.url);
  }

  updateUser(_id: number, username: string, address: string, firstName: string, lastName: string, email: string) {
    return this.http.put<any[]>(this.url + "/" + _id, {
      'username': username, 'address': address, 'firstName': firstName, 'lastName': lastName, 'email': email
    });
  }

  updateRole(_id: number, role: string) {
    return this.http.put<any[]>(this.urlRoles + "/" + _id, {
      'role': role
    });
  }

  deleteUser(_id: number) {
    return this.http.delete<any[]>(this.url + "/" + _id);
  }

  //mock data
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
  getLatestUserId(): number {
    this.removeTemporarily = this.listOfUsers.pop()!;
    this.latestId = this.removeTemporarily.id;
    this.listOfUsers.push(this.removeTemporarily);
    return this.latestId;
  }
  addUser(item: myUser): void {
    this.listOfUsers.push(item);
  }
  // updateUser(userId: number, item: myUser): void {
  //   this.changeIndex = this.listOfUsers.map(object => object.id).indexOf(userId);
  //   this.listOfUsers[this.changeIndex] = item;
  // }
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
  // deleteUser(userId: number) {
  //   this.changeIndex = this.listOfUsers.map(object => object.id).indexOf(userId);
  //   this.listOfUsers.splice(this.changeIndex);
  // }
}
