import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from 'src/app/services/stock.service';
import { inStock } from 'src/app/models/inStock';
import { FileService } from 'src/app/services/file.service';

@Component({
  selector: 'app-updates',
  templateUrl: './updates.component.html',
  styleUrls: ['./updates.component.css']
})
export class UpdatesComponent implements OnInit {
  addStockForm!: FormGroup;
  stocks: any = [];
  shortLink: string = "";
  loading: boolean = false; // Flag variable
  file!: File; // Variable to store f ile

  //mock data
  availableStock!: inStock[];
  newStock!: inStock;
  chosenStock!: inStock;
  latestStockId!: number;

  constructor(private fb: FormBuilder, private modalService: NgbModal, 
    private stockService: StockService, private fileService: FileService) {
      this.stockService.getAllStock().subscribe(stocks => {
        this.stocks = stocks;
      })
     }

  ngOnInit(): void {
    // this.availableStock = this.stockService.getStock();
    // console.log(this.availableStock[0]);
    // console.log(this.availableStock[1]);
    // console.log(this.availableStock[2]);
    // console.log(this.availableStock.length);
    // console.log(this.availableStock);
    // this.latestStockId = this.stockService.getLatestStockId();
    this.addStockForm = this.fb.group({
      id: 0,
      name: ["", Validators.required],
      quantity: [null, [Validators.required, Validators.min(1)]],
      price: [null, [Validators.required, Validators.min(1)]],
      cart: null,
      image: ["", Validators.required]
    })
  }
  onSubmit() {
    this.stockService.insertStock(this.addStockForm.value.name, this.addStockForm.value.quantity,
      parseInt(this.addStockForm.value.price), 0, this.addStockForm.value.image).subscribe(
        results => {
          location.reload();
        }
      )

    //mock data
    // this.newStock = new inStock();

    // this.newStock.id = this.latestStockId + 1;
    // this.newStock.name = this.addStockForm.value.name;
    // this.newStock.quantity = this.addStockForm.value.quantity;
    // this.newStock.price = this.addStockForm.value.price;
    // this.newStock.cart = 0;
    // this.newStock.image = this.addStockForm.value.image;

    // this.stockService.addStock(this.newStock);
    // this.addStockForm.reset();

    // console.log(this.stockService.getStock());
    // console.log(this.newStock);
  }
  open(content: any) {
    this.modalService.open(content);
  }

  deleteStock(id: number) {
    this.stockService.removeStock(id).subscribe(results => {
      location.reload();
    })
  }

  updateStock(_id: number) {
    var cart = 0;
    var name = (document.getElementById(_id + '_name') as HTMLInputElement).value;
    var price = (document.getElementById(_id + '_price') as HTMLInputElement).value;
    var quantity = (document.getElementById(_id + '_quantity') as HTMLInputElement).value;
    var image = (document.getElementById(_id + '_image') as HTMLInputElement).value;
    this.stockService.updateStock(_id, name, parseInt(quantity), parseInt(price), cart, image).subscribe(
      results => {
        location.reload();
      }
    )
  }

  // On file Select
  onChange(event: any) {
    this.file = event.target.files[0];
}

// OnClick of button Upload
onUpload() {
    this.loading = !this.loading;
    console.log(this.file);
    this.fileService.upload(this.file).subscribe(
        (event: any) => {
            if (typeof (event) === 'object') {

                // Short link via api response
                this.shortLink = event.link;

                this.loading = false; // Flag variable 
                console.log(this.shortLink);
            }
        }
    );
}

  // removeStock(id: number): void {
  //   this.stockService.deleteStock(id);
  // }
}
