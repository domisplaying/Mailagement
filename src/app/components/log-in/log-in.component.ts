import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/services/user.service';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.css']
})
export class LogInComponent implements OnInit {
  loginForm!: FormGroup;
  results: any = false;

  userId!: any;
  loggedIn: boolean = false;

  constructor(private fb: FormBuilder, private modalService: NgbModal, private userService: UserService,
    private authService: AuthService, private router: Router) { }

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
    this.authService.authUser(this.loginForm.value.username, this.loginForm.value.password).subscribe(
      data => {
        this.results = data; //results declared earlier
        if (this.results[0].auth) {
          this.authService.setSecureToken(this.loginForm.value.username);
          this.authService.setUserRole(this.results[0].role);
          this.router.navigateByUrl('/service'); //after logging in, where do I go?
        }
        else {
          console.log("Wrong username or password");
        }
      }
    )

    //mock data
    // this.userId = this.userService.getUserId(this.loginForm.value.username, this.loginForm.value.password)
    // if (this.userId == undefined) {
    //   this.loginForm.reset();
    //   console.log("Invalid username or password");
    // }
    // else {
    //   this.loginForm.reset();
    //   sessionStorage.setItem("LoggedInUser", this.userId);
    //   console.log("Logged in");
    //   this.loggedIn = true;
    // }
  }

}
