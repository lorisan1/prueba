import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { Product } from '../interface/product.interface';

@Injectable({providedIn: 'root'})

export class ProductService {

  apiUrl= "https://fakestoreapi.com/products"


  constructor(private http: HttpClient) { }


  getDatos(limit:number, sort: string):Observable<Product[]>{
    return this.http.get<Product[]>(`${this.apiUrl}?limit=${limit}&sort=${sort}`);
  }


  getAllDatos():Observable<Product[]>{
    return this.http.get<Product[]>(`${this.apiUrl}`);
  }














}
