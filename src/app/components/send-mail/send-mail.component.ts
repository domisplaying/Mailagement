import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-send-mail',
  templateUrl: './send-mail.component.html',
  styleUrls: ['./send-mail.component.css']
})
export class SendMailComponent implements OnInit {
  sendMailForm!: FormGroup;
  physicalMail: boolean = true;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal) { }

  ngOnInit(): void {
    this.sendMailForm = this.fb.group({
      senderName: "",
      senderAddress: "",
      receiverName: "",
      receiverAddress: ""
    })
  }
  onSubmit() {
    
  }
  uploadMail() {
    this.physicalMail = false;
  }
  sendMail() {
    this.physicalMail = true;
  }

  open(content: any) {
    this.modalService.open(content);
  }

}
