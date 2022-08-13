import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';
import { ServiceService } from 'src/app/services/service.service';
import { mail } from 'src/app/models/mail';
import { purchases } from 'src/app/models/purchases';


@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent implements OnInit {
  totalPrice: number = 0;
  availableStock!: any;
  sendMailForm!: FormGroup;
  purchaseForm!: FormGroup;
  newMail!: mail;
  newPurchase!: purchases
  physicalMail: boolean = true;
  today: any = new Date();
  itemsBought: Array<string> = [];
  itemsBoughtQuantity: Array<number> = [];
  itemIndex!: number;
  latestMailId!: number;
  latestPurchaseId!: number;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal, private stockService: StockService, private serviceService: ServiceService) {
      this.stockService.getAllStock().subscribe(stocks => {
        this.availableStock = stocks;
      })
     }

  ngOnInit(): void {
    this.latestMailId = this.serviceService.getLatestMailId();
    this.latestPurchaseId = this.serviceService.getLatestPurchaseId();
    this.availableStock = this.stockService
    //this.availableStock = this.stockService.getStock();
    this.sendMailForm = this.fb.group({
      id: 0,
      userId: 0,
      type: "",
      date: "",
      senderNameMail: ["", Validators.required],
      senderAddressMail: ["", Validators.required],
      receiverNameMail: ["", Validators.required],
      receiverAddressMail: ["", Validators.required],
      price: 0
    })
    this.purchaseForm = this.fb.group({
      id: 0,
      userId: 0,
      type: "",
      date: "",
      items: [],
      quantity: [],
      receiverName: ["", Validators.required],
      receiverAddress: ["", Validators.required],
      price: 0
    })
  }
  //online store
  upQuantity(item: any) {
    if (item.cart < item.quantity) { //items purchased cannot be more than the amount in stock
      item.cart++
      this.totalPrice += item.price
      if (item.cart == 1) {
        this.itemsBought.push(item.name);
        this.itemsBoughtQuantity.push(item.cart);
      }
      this.itemIndex = this.itemsBought.indexOf(item.name); //since indexes of itemBought and itemBoughtQuantity are the same
      this.itemsBoughtQuantity[this.itemIndex] = item.cart; //can be used to update the itemBoughtQuantity
      console.log(this.itemsBought);
      console.log(this.itemsBoughtQuantity);
    }
  }
  downQuantity(item: any) {
    if (item.cart > 0) { //items purchased cannot be below 0
      item.cart--
      this.totalPrice -= item.price
      if (item.cart != 0) {
        this.itemIndex = this.itemsBought.indexOf(item.name);
        this.itemsBoughtQuantity[this.itemIndex] = item.cart; 
      }
      else {
        this.itemIndex = this.itemsBought.indexOf(item.name); //find the index of the item to be removed
        this.itemsBought.splice(this.itemIndex, 1); //remove the item
        this.itemsBoughtQuantity.splice(this.itemIndex, 1);
      }
      console.log(this.itemsBought);
      console.log(this.itemsBoughtQuantity);
    }
  }
  onSubmitPurchase() {
    //mock data
    // this.newPurchase = new purchases();

    // this.newPurchase.id = this.latestPurchaseId + 1;
    // this.newPurchase.userId = parseInt(sessionStorage.getItem("LoggedInUser")!);
    // this.newPurchase.type = "Store";
    // this.newPurchase.date = String(this.today.getDate()).padStart(2, '0') + "/" 
    // + String(this.today.getMonth() + 1).padStart(2, '0') + "/" + this.today.getFullYear();
    // this.newPurchase.items = this.itemsBought;
    // this.newPurchase.quantity = this.itemsBoughtQuantity;
    // this.newPurchase.receiverName = this.purchaseForm.value.receiverName;
    // this.newPurchase.receiverAddress = this.purchaseForm.value.receiverAddress;
    // this.newPurchase.price = this.totalPrice;

    // this.serviceService.addPurchase(this.newPurchase);

    var username = sessionStorage.getItem("LoggedIn")!;
    var type = "Store";
    var date = String(this.today.getDate()).padStart(2, '0') + "/" 
    + String(this.today.getMonth() + 1).padStart(2, '0') + "/" + this.today.getFullYear();
    var items = this.itemsBought;
    var quantity = this.itemsBoughtQuantity;
    var receiverName = this.purchaseForm.value.receiverName;
    var receiverAddress = this.purchaseForm.value.receiverAddress;
    var price = this.totalPrice;
    this.serviceService.insertPurchase(username, type, date, items, quantity, receiverName, receiverAddress, price).subscribe(
      results => {
        //location.reload();
      }
    )
    this.purchaseForm.reset();

    console.log(this.availableStock);
    for (let i = 0; i < this.availableStock.length; i++) { //clear the cart
      this.availableStock[i].quantity = this.availableStock[i].quantity - this.availableStock[i].cart
      this.stockService.updateQuantity(this.availableStock[0]._id, this.availableStock[0].quantity).subscribe(
        results => {
          console.log("WOrks???")
        }
      )
      console.log(this.availableStock);
      this.availableStock[i].cart = 0
    }

    this.totalPrice = 0;
  }
  //send mail
  onSubmitMail() {
    this.newMail = new mail();

    this.newMail.id = this.latestMailId + 1;
    this.newMail.userId = parseInt(sessionStorage.getItem("LoggedInUser")!);
    this.newMail.type = "Mail";
    this.newMail.date = String(this.today.getDate()).padStart(2, '0') + "/" 
    + String(this.today.getMonth() + 1).padStart(2, '0') + "/" + this.today.getFullYear();
    this.newMail.receiverName = this.sendMailForm.value.receiverNameMail;
    this.newMail.receiverAddress = this.sendMailForm.value.receiverAddressMail;
    this.newMail.senderName = this.sendMailForm.value.senderNameMail;
    this.newMail.senderAddress = this.sendMailForm.value.senderAddressMail;
    this.newMail.price = 5;

    this.serviceService.addMail(this.newMail);

    var username = sessionStorage.getItem("LoggedIn")!;
    var type = "Mail";
    var date = String(this.today.getDate()).padStart(2, '0') + "/" 
    + String(this.today.getMonth() + 1).padStart(2, '0') + "/" + this.today.getFullYear();
    var receiverName = this.sendMailForm.value.receiverNameMail;
    var receiverAddress = this.sendMailForm.value.receiverAddressMail;
    var senderName = this.sendMailForm.value.senderNameMail;
    var senderAddress = this.sendMailForm.value.senderAddressMail;
    var price = 5
    this.serviceService.insertMail(username, type, date, receiverName, receiverAddress, senderName, senderAddress, price).subscribe(
      results => {
        //location.reload();
      }
    )
    this.sendMailForm.reset();

    console.log(this.serviceService.getMail());
    console.log(this.newMail);
  }
  uploadMail() {
    this.physicalMail = false;
  }
  sendMail() {
    this.physicalMail = true;
    location.reload();
  }

  open(content: any) {
    this.modalService.open(content);
  }

}
