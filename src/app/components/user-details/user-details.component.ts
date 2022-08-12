import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { ServiceService } from 'src/app/services/service.service';
import { mail } from 'src/app/models/mail';
import { purchases } from 'src/app/models/purchases';
import { myUser } from 'src/app/models/myUser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {
  username!: string;
  loggedInUser!: number
  userMailInfo!: mail[];
  userPurchaseInfo!: purchases[];
  //profile!: myUser;
  profile: any = {};

  historyMail: any = [];
  historyPurchase: any = [];

  constructor(private modalService: NgbModal, private route: ActivatedRoute, private userService: UserService, 
    private serviceService: ServiceService, private router: Router) {
    this.route.params.subscribe(params => {
      this.username = params['id'];
      console.log(this.username);
      this.serviceService.getHistory(this.username, "Mail").subscribe(
        historyMail => {
          this.historyMail = historyMail;
          console.log("Just checkin" + this.historyMail.toString());
        });
      this.serviceService.getHistory(this.username, "Store").subscribe(
        historyPurchase => {
          this.historyPurchase = historyPurchase;
          console.log("Just checkin" + this.historyMail.toString());
        });
      this.userService.getProfile(this.username).subscribe(profile => {
        this.profile = profile;
        console.log(this.profile);
      })
    })
   }

  ngOnInit(): void {
    this.loggedInUser = parseInt(sessionStorage.getItem("LoggedInUser")!);
    // this.route.params.subscribe(params => {
    //   this.username = params['id'];
    //   console.log(this.username);
    // })
    // this.userMailInfo = this.serviceService.getUserMail(this.id);
    // this.userPurchaseInfo = this.serviceService.getUserPurchases(this.id);
    // this.profile = this.userService.getSpecificUser(this.id);
  }
  deleteUser(_id: number) {
    this.userService.deleteUser(_id).subscribe(results => {
      //this.authService.logout();
    })
  //   this.userService.deleteUser(this.id);
  //   if (this.loggedInUser == this.id) { //if user deletes his own account
  //     sessionStorage.clear();
  //   }
  }
  changeRole() {
    if (this.profile[0].role == "user") {
      console.log("Worked")
      this.userService.updateRole(this.profile[0]._id, "admin").subscribe(
        results => {
          console.log("Role changed to admin")
        }
      )
    }
    else {
      this.userService.updateRole(this.profile[0]._id, "user").subscribe(
        results => {
          console.log("Role changed to user")
        }
      )
    }
  }
  open(item: any) {
    this.modalService.open(item);
  }
}