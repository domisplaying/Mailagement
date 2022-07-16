import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  signUpForm!: FormGroup;
  newUser!: myUser;
  latestUserId!: number;

  constructor(private fb: FormBuilder, private userService: UserService,
    private modalService: NgbModal) { }

  ngOnInit(): void {
    console.log("Does it work")
    this.latestUserId = this.userService.getLatestUserId();
    console.log("Does it work")
    console.log(this.latestUserId);

    this.signUpForm = this.fb.group({
      id: 0,
      username: '',
      address: '',
      password: '',
      firstName: '',
      lastName: '',
      email: ''
    })
  }

  open(content: any) {
    this.modalService.open(content);
  }

  onSubmit() {
    this.newUser = new myUser();

    this.newUser.id = this.latestUserId + 1;
    this.newUser.username = this.signUpForm.value.username;
    this.newUser.address = this.signUpForm.value.address;
    this.newUser.password = this.signUpForm.value.password;
    this.newUser.firstName = this.signUpForm.value.firstName;
    this.newUser.lastName = this.signUpForm.value.lastName;
    this.newUser.email = this.signUpForm.value.email;
    this.newUser.roles = "user";

    this.userService.addUser(this.newUser);
    this.signUpForm.reset();

    console.log(this.userService.getUsers());
    console.log(this.newUser);
  }

}
