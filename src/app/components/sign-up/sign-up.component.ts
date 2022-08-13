import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { passwordMatchValidator } from 'src/app/custom.validatos';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { myUser } from 'src/app/models/myUser';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  signUpForm!: FormGroup;
  //mock data
  // newUser!: myUser;
  // latestUserId!: number;

  constructor(private fb: FormBuilder, private userService: UserService,
    private modalService: NgbModal, private authService: AuthService,
    private router: Router) { }

  ngOnInit(): void {
    //mock data
    //this.latestUserId = this.userService.getLatestUserId();

    this.signUpForm = this.fb.group({
      username: ['', Validators.required],
      address: ['', Validators.required],
      pwSet: this.fb.group({
        password: ['', [Validators.required, Validators.minLength(8)]],
        password2: ['', Validators.required]
      }, {validators: passwordMatchValidator}),
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ''
    })
  }     

  open(content: any) {
    this.modalService.open(content);
  }

  onSubmit() {
    this.authService.regUser(this.signUpForm.value.username, this.signUpForm.get('pwSet.password')?.value,
      this.signUpForm.value.address, this.signUpForm.value.firstName, this.signUpForm.value.lastName,
      this.signUpForm.value.email, 'user').subscribe();
    //this.router.navigateByUrl('/login');

    this.signUpForm.reset();

    //mock data
    // this.newUser = new myUser();

    // this.newUser.id = this.latestUserId + 1;
    // this.newUser.username = this.signUpForm.value.username;
    // this.newUser.address = this.signUpForm.value.address;
    // this.newUser.password = this.signUpForm.value.password;
    // this.newUser.firstName = this.signUpForm.value.firstName;
    // this.newUser.lastName = this.signUpForm.value.lastName;
    // this.newUser.email = this.signUpForm.value.email;
    // this.newUser.roles = "user";

    // this.userService.addUser(this.newUser);
    // console.log(this.userService.getUsers());
    // console.log(this.newUser);
  }

}
