import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  //updateUserForm!: FormGroup;
  newProfile!: myUser;
  oldProfile!: myUser;
  userId!: number;
  profile: any = {};
  private sub: any;

  constructor(private fb: FormBuilder, private userService: UserService,
    private modalService: NgbModal, private authService: AuthService, private router: Router) {
      this.userService.getProfile(sessionStorage.getItem("LoggedIn")!.toString()).subscribe(x => {
        this.profile = x[0];
      })
    }

  ngOnInit(): void {
  }

  updateUser(_id: number) {
    var username = (document.getElementById(_id + '_username') as HTMLInputElement).value;
    var address = (document.getElementById(_id + '_address') as HTMLInputElement).value;
    var firstName = (document.getElementById(_id + '_firstName') as HTMLInputElement).value;
    var lastName = (document.getElementById(_id + '_lastName') as HTMLInputElement).value;
    var email = (document.getElementById(_id + '_email') as HTMLInputElement).value;

    this.userService.updateUser(_id, username, address, firstName, lastName, email).subscribe(
      results => {
        location.reload();
      }
    )
  }

  deleteUser(_id: number) {
    this.userService.deleteUser(_id).subscribe(results => {
      this.authService.logout();
      location.reload();
    })
  }

  onSubmit() {
    // this.newProfile = new myUser();

    // this.newProfile.id = this.oldProfile.id;
    // this.newProfile.username = this.updateUserForm.value.username;
    // this.newProfile.address = this.updateUserForm.value.address;
    // this.newProfile.password = this.updateUserForm.value.password;
    // this.newProfile.firstName = this.updateUserForm.value.firstName;
    // this.newProfile.lastName = this.updateUserForm.value.lastName;
    // this.newProfile.email = this.updateUserForm.value.email;
    // this.newProfile.roles = this.oldProfile.roles;

    // this.userService.updateUser(this.oldProfile.id, this.newProfile);
    // console.log(this.newProfile);
    // console.log(this.userService.getSpecificUser(this.userId));
  }
  // deleteUser(_id: number) {
  //   this.userService.deleteUser(this.userId);
  //   sessionStorage.clear();
  // }
  logoutUser(): void {
    this.authService.logout();
    //sessionStorage.clear();
    this.router.navigateByUrl('/login');

    //mock data
    // sessionStorage.clear();
  }
  open(item: any) {
    this.modalService.open(item);
  }

}
