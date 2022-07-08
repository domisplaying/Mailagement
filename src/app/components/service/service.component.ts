import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';
import { myUser } from 'src/app/models/myUser';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent implements OnInit {
  totalPrice: number = 0;
  availableStock!: inStock[];
  sendMailForm!: FormGroup;
  physicalMail: boolean = true;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal, private stockService: StockService) { }

  ngOnInit(): void {
    this.availableStock = this.stockService.getStock();
    this.sendMailForm = this.fb.group({
      senderName: "",
      senderAddress: "",
      receiverName: "",
      receiverAddress: ""
    })
  }
  //online store
  upQuantity(item: any) {
    if (item.cart < item.quantity) {
      item.cart++
      item.quantity = item.quantity - 1
      this.totalPrice += item.price
    }
  }
  downQuantity(item: any) {
    if(item.cart > 0) {
      item.cart--
      item.quantity = item.quantity + 1
      this.totalPrice -= item.price
    }
  }
  onSubmitPurchase() {
    console.log(this.availableStock);
    for (let i = 0; i < this.availableStock.length; i ++) { //clear the cart
      this.availableStock[i].cart = 0;
    }
    this.totalPrice = 0;
  }
  //send mail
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
