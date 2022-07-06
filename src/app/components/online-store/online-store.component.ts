import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';

@Component({
  selector: 'app-online-store',
  templateUrl: './online-store.component.html',
  styleUrls: ['./online-store.component.css']
})
export class OnlineStoreComponent implements OnInit {
  onlineStoreForm!: FormGroup;
  totalPrice: number = 0;
  availableStock!: inStock[];

  constructor(private fb: FormBuilder, private modalService: NgbModal, private stockService: StockService) { }

  ngOnInit(): void {
    this.availableStock = this.stockService.getStock();
    this.onlineStoreForm = this.fb.group({
      username: "",
      password: ""
    })
  }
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

  open(content: any) {
    this.modalService.open(content);
  }

  onSubmit() {
    alert("Has been submitted");
  }

}
