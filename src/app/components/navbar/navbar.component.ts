import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  loggedIn: boolean = false;
  userId!: any; //could be null

  constructor() { }

  ngOnInit(): void {
    this.userId = sessionStorage.getItem("LoggedInUser");
    if (this.userId != null) {
      this.loggedIn = true;
    }
  }

}
