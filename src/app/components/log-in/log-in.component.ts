import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.css']
})
export class LogInComponent implements OnInit {
  loginForm!: FormGroup;
  userId!: any;
  loggedIn: boolean = false;

  constructor(private fb: FormBuilder, private modalService: NgbModal, private userService: UserService) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: "",
      password: ""
    })
  }

  openLogin(content: any) {
    if (this.loggedIn == true) {
      this.modalService.open(content);
    }
  }

  openInvalid(content: any) {
    if (this.loggedIn == false) {
      this.modalService.open(content);
    }
  }

  onSubmit() {
    this.userId = this.userService.getUserId(this.loginForm.value.username, this.loginForm.value.password)
    if (this.userId == undefined) {
      this.loginForm.reset();
      console.log("Invalid username or password");
    }
    else {
      this.loginForm.reset();
      sessionStorage.setItem("LoggedInUser", this.userId);
      console.log("Logged in");
      this.loggedIn = true;
    }
  }
  reloadPage() {
    for (let i = 1; i <= 2; i++) {
      setTimeout(() => location.reload(), 2000);
    }
  }

}
