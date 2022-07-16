import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  listOfUsers: myUser[] = [];

  constructor(private modalService: NgbModal, private userService: UserService) { }

  ngOnInit(): void {
    this.listOfUsers = this.userService.getUsers();
  }

}
