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
  updateUserForm!: FormGroup;
  newProfile!: myUser;
  oldProfile!: myUser;
  userId!: number;

  constructor(private fb: FormBuilder, private userService: UserService,
    private modalService: NgbModal, private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    //mock data
    // this.userId = parseInt(sessionStorage.getItem("LoggedInUser")!);
    // console.log(this.userId);
    // console.log(this.userService.getUsers());
    // this.oldProfile = this.userService.getSpecificUser(this.userId);
    // console.log(this.oldProfile);
    this.updateUserForm = this.fb.group({
      username: "Hello",
      address: "Hello",
      firstName: "Hello",
      lastName: "Hello",
      email: "Hello",
      password: "Hello"
      // username: this.oldProfile.username,
      // address: this.oldProfile.address,
      // password: this.oldProfile.password,
      // firstName: this.oldProfile.firstName,
      // lastName: this.oldProfile.lastName,
      // email: this.oldProfile.email
    })
  }

  onSubmit() {
    this.newProfile = new myUser();

    this.newProfile.id = this.oldProfile.id;
    this.newProfile.username = this.updateUserForm.value.username;
    this.newProfile.address = this.updateUserForm.value.address;
    this.newProfile.password = this.updateUserForm.value.password;
    this.newProfile.firstName = this.updateUserForm.value.firstName;
    this.newProfile.lastName = this.updateUserForm.value.lastName;
    this.newProfile.email = this.updateUserForm.value.email;
    this.newProfile.roles = this.oldProfile.roles;

    this.userService.updateUser(this.oldProfile.id, this.newProfile);
    console.log(this.newProfile);
    console.log(this.userService.getSpecificUser(this.userId));
  }
  deleteUser() {
    this.userService.deleteUser(this.userId);
    sessionStorage.clear();
  }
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
