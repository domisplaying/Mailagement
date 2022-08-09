import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {
  id!: number;
  stocks: any = [];
  oldStock!: inStock;
  newStock!: inStock;
  updateStockForm!: FormGroup;
  private sub: any;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal, private route: ActivatedRoute, private stockService: StockService) {
      this.stockService.getSpecificStock().subscribe(stocks => {
        this.stocks = stocks;
      })
     }

  ngOnInit(): void {
    // this.sub = this.route.params.subscribe(params => {
    //   this.id = +params['_id'];
    //   console.log(this.id);
    // })

    console.log(this.stocks);
    this.updateStockForm = this.fb.group({
      name: this.stocks[0].name,
      price: this.stocks[0].price,
      quantity: this.stocks[0].quantity,
      image: this.stocks[0].image
    })


    //mock data
    // this.oldStock = this.stockService.getStockItem(this.id);
    // console.log(this.oldStock);
    // this.updateStockForm = this.fb.group({
    //   name: this.oldStock.name,
    //   price: this.oldStock.price,
    //   quantity: this.oldStock.quantity,
    //   image: this.oldStock.image
    // })
  }

  onSubmit() {
    //mock data
    // this.newStock = new inStock();

    // this.newStock.id = this.oldStock.id;
    // this.newStock.name = this.updateStockForm.value.name;
    // this.newStock.price = this.updateStockForm.value.price;
    // this.newStock.quantity = this.updateStockForm.value.quantity;
    // this.newStock.cart - this.oldStock.cart;
    // this.newStock.image = this.updateStockForm.value.image;

    // this.stockService.updateStock(this.oldStock.id, this.newStock);
    // console.log(this.newStock);
    // console.log(this.stockService.getStock());
  }
  open(content: any) {
    this.modalService.open(content);
  }

}
