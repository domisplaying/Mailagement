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
  profile: any = {};
  historyMail: any = [];
  historyPurchase: any = [];
  //mock data
  //profile!: myUser;
  // loggedInUser!: number
  // userMailInfo!: mail[];
  // userPurchaseInfo!: purchases[];

  constructor(private modalService: NgbModal, private route: ActivatedRoute, private userService: UserService, 
    private serviceService: ServiceService, private router: Router) {
    this.route.params.subscribe(params => {
      this.username = params['id'];
      this.serviceService.getHistory(this.username, "Mail").subscribe(
        historyMail => {
          this.historyMail = historyMail;
        });
      this.serviceService.getHistory(this.username, "Store").subscribe(
        historyPurchase => {
          this.historyPurchase = historyPurchase;
        });
      this.userService.getProfile(this.username).subscribe(profile => {
        this.profile = profile;
      })
    })
   }

  ngOnInit(): void {
    //mock data
    // this.loggedInUser = parseInt(sessionStorage.getItem("LoggedInUser")!);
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
      this.userService.updateRole(this.profile[0]._id, "admin").subscribe(
        results => {
        }
      )
    }
    else {
      this.userService.updateRole(this.profile[0]._id, "user").subscribe(
        results => {
        }
      )
    }
  }
  open(item: any) {
    this.modalService.open(item);
  }
}