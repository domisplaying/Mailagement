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

  constructor(private fb: FormBuilder, private modalService: NgbModal, private userService: UserService) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: "",
      password: ""
    })
  }

  open(content: any) {
    this.modalService.open(content);
  }

  onSubmit() {
    this.userId = this.userService.getUserId(this.loginForm.value.username, this.loginForm.value.password)
    this.loginForm.reset();
    sessionStorage.setItem("LoggedInUser", this.userId);
    console.log("Logged in");
  }
  reloadPage() {
    for (let i = 1; i <= 2; i++) {
      setTimeout(() => location.reload(), 2000);
    }
  }

}
