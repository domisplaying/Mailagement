import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { ServiceService } from 'src/app/services/service.service';
import { mail } from 'src/app/models/mail';
import { purchases } from 'src/app/models/purchases';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {
  id!: number;
  loggedInUser!: number
  userMailInfo!: mail[];
  userPurchaseInfo!: purchases[];
  profile!: myUser;

  constructor(private modalService: NgbModal, private route: ActivatedRoute, private userService: UserService, private serviceService: ServiceService) { }

  ngOnInit(): void {
    this.loggedInUser = parseInt(sessionStorage.getItem("LoggedInUser")!);
    this.route.params.subscribe(params => {
      this.id = +params['id'];
      console.log(this.id);
    })
    this.userMailInfo = this.serviceService.getUserMail(this.id);
    this.userPurchaseInfo = this.serviceService.getUserPurchases(this.id);
    this.profile = this.userService.getSpecificUser(this.id);
  }
  deleteUser() {
    this.userService.deleteUser(this.id);
    if (this.loggedInUser == this.id) { //if user deletes his own account
      sessionStorage.clear();
      for (let i = 1; i <= 2; i++) {
        setTimeout(() => location.reload(), 2000); //after 2 seconds, reload the page so that navbar can update
      }
    }
  }
  changeRole() {
    this.userService.changeRole(this.id);
  }
  open(item: any) {
    this.modalService.open(item);
  }
}