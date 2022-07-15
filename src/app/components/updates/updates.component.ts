import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';

@Component({
  selector: 'app-updates',
  templateUrl: './updates.component.html',
  styleUrls: ['./updates.component.css']
})
export class UpdatesComponent implements OnInit {
  availableStock!: inStock[];
  addStockForm!: FormGroup;
  newStock!: inStock;
  chosenStock!: inStock;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal, private stockService: StockService) { }

  ngOnInit(): void {
    this.availableStock = this.stockService.getStock();
    this.addStockForm = this.fb.group({
      id: 0,
      name: "",
      quantity: 0,
      price: null,
      cart: null,
      image: ""
    })
  }
  onSubmit() {
    this.newStock = new inStock();

    this.newStock.id = 3;
    this.newStock.name = this.addStockForm.value.name;
    this.newStock.quantity = this.addStockForm.value.quantity;
    this.newStock.price = this.addStockForm.value.price;
    this.newStock.cart = 0;
    this.newStock.image = this.addStockForm.value.image;

    this.stockService.addStock(this.newStock);
    this.addStockForm.reset();

    console.log(this.stockService.getStock());
    console.log(this.newStock);
  }
  onSubmitUpdate() {
    this.newStock = new inStock();
  }
  openEdit(content: any, item: inStock) {
    this.modalService.open(content);
    this.chosenStock.id = item.id;
    this.chosenStock.name = item.name;
    this.chosenStock.price = item.price;
    this.chosenStock.quantity = item.quantity;
    this.chosenStock.image = item.image;
    this.chosenStock.cart = item.cart;
  }
}
