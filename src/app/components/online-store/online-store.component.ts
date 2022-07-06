import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';

@Component({
  selector: 'app-online-store',
  templateUrl: './online-store.component.html',
  styleUrls: ['./online-store.component.css']
})
export class OnlineStoreComponent implements OnInit {
  totalPrice: number = 0;
  availableStock!: inStock[];

  constructor(private modalService: NgbModal, private stockService: StockService) { }

  ngOnInit(): void {
    this.availableStock = this.stockService.getStock();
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
    console.log(this.availableStock);
    for (let i = 0; i < this.availableStock.length; i ++) { //clear the cart
      this.availableStock[i].cart = 0;
    }
    this.totalPrice = 0;
  }

}
