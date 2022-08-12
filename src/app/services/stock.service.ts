import { Injectable } from '@angular/core';
import { inStock } from '../models/inStock';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  changeIndex!: number;
  removeTemporarily!: inStock;
  latestId!: number;

  private stockList: inStock[] = [
    {
      id: 1,
      name: "Envelop",
      quantity: 100,
      price: 1,
      cart: 0,
      image: "assets/Image_logo.PNG"
    },
    {
      id: 2,
      name: "Stamp",
      quantity: 200,
      price: 0.50,
      cart: 0,
      image: "assets/Stamp_store.png"
    }
  ]

  constructor(private http: HttpClient) { }

  url: string = "http://localhost:3000/api/stocks";
  urlQuantity: string = "http://localhost:3000/api/quantity";

  insertStock(name: string, quantity: number, price: number, cart: 0, image: string) {
    return this.http.post<any[]>(this.url, { 'name': name, "quantity": quantity, "price": price, "cart": cart, "image": image });
  }

  getAllStock() {
    return this.http.get<any[]>(this.url);
  }

  //perform HTTP put request to /api/posts/_id
  updateStock(_id: number, name: string, quantity: number, price: number, cart: number, image: string) {
    return this.http.put<any[]>(this.url + "/" + _id, {
      'name': name, "quantity": quantity, "price": price, "cart": cart, "image": image
    });
  }

  updateQuantity(_id: number, quantity: number) {
    return this.http.put<any[]>(this.urlQuantity + "/" + _id, {
      "quantity": quantity
    });
  }

  removeStock(_id: number) {
    return this.http.delete<any[]>(this.url + "/" + _id);
  }

  //mock data
  getStock(): inStock[] {
    return this.stockList;
  }
  getStockItem(stockId: number): any {
    for (let i = 0; i < this.stockList.length; i++) {
      if (this.stockList[i].id == stockId) {
        return this.stockList[i];
      }
    }
  }
  getLatestStockId(): number {
    this.removeTemporarily = this.stockList.pop()!;
    this.latestId = this.removeTemporarily.id;
    this.stockList.push(this.removeTemporarily);
    return this.latestId;
  }
  addStock(item: inStock): void {
    this.stockList.push(item);
  }
  // updateStock(id: number, item: inStock): void {
  //   this.changeIndex = this.stockList.map(object => object.id).indexOf(id);
  //   this.stockList[this.changeIndex] = item;
  // }
  // deleteStock(id: number) {
  //   this.changeIndex = this.stockList.map(object => object.id).indexOf(id);
  //   this.stockList.splice(this.changeIndex);
  // }
}
