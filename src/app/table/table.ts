import { Component, OnInit } from '@angular/core';
import { ProductService } from '../service/product.service';
import { Product } from '../interface/product.interface';

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table implements OnInit {


  public Data: Product[] = []
  public fullData: Product[] = []


  name: string = ''
  limit: number = 10;
  sort:string = 'asc'

  constructor(private productService: ProductService){}

  ngOnInit():void{

    this.LoadProduct();
    this.getallProduct();

  }



  LoadProduct(){

    this.productService.getDatos(this.limit, this.sort).subscribe(resp => this.Data = resp )

  }

  getallProduct(){

        this.productService.getAllDatos().subscribe(resp => this.fullData = resp )

  }



  searchName(){

    if(!this.name.trim ()) return this.LoadProduct();

    this.Data = this.fullData
    .filter(p => p.title.toLocaleLowerCase().includes(this.name.toLocaleLowerCase()))

  }


  UpdateProduct(){

    if(this.limit < 1 ){
       this.limit = 1;
    }

    this.LoadProduct();


  }



}

