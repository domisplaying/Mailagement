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
  oldStock!: inStock;
  newStock!: inStock;
  updateStockForm!: FormGroup;
  private sub: any;

  constructor(private fb: FormBuilder,
    private modalService: NgbModal, private route: ActivatedRoute, private stockService: StockService) { }

  ngOnInit(): void {
    this.sub = this.route.params.subscribe(params => {
      this.id = +params['id'];
      console.log(this.id);
    })
    this.oldStock = this.stockService.getStockItem(this.id);
    console.log(this.oldStock);
    this.updateStockForm = this.fb.group({
      id: this.oldStock.id,
      name: this.oldStock.name,
      price: this.oldStock.price,
      quantity: this.oldStock.quantity,
      cart: this.oldStock.cart,
      image: this.oldStock.image
    })
  }

  onSubmit() {
    this.newStock = new inStock();

    this.newStock.id = this.oldStock.id;
    this.newStock.name = this.updateStockForm.value.name;
    this.newStock.price = this.updateStockForm.value.price;
    this.newStock.quantity = this.updateStockForm.value.quantity;
    this.newStock.cart - this.oldStock.cart;
    this.newStock.image = this.updateStockForm.value.image;

    this.stockService.updateStock(this.oldStock.id - 1, this.newStock);
    console.log(this.newStock);
    console.log(this.stockService.getStock());
  }
  open(content: any) {
    this.modalService.open(content);
  }

}
