import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.css']
})
export class LogInComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder, private modalService: NgbModal) { }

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
    this.loginForm.reset();
    console.log("Logged in");
  }

}
