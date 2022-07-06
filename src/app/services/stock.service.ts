import { Injectable } from '@angular/core';
import { inStock } from '../models/inStock';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private stockList: inStock[] = [
    {
      id: 1,
      name: "Envelop",
      quantity: 100,
      price: 1,
      cart: 0
    },
    {
      id: 2,
      name: "Stamp",
      quantity: 200,
      price: 0.50,
      cart: 0
    }
  ]

  constructor() { }

  getStock(): inStock[] {
    return this.stockList;
  }
}
