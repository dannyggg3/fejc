import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { WebServiceService } from 'src/app/services/web-service.service';
import { NavController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnInit {

  carrito:any=[];
  total:any;

  constructor(private storage:Storage,private web_service:WebServiceService,private router:NavController) { }

  ngOnInit() {
    this.storage.get('carrito').then((data)=>{
      this.carrito=data;
      this.total=0.00;
      for(let a=0;a<=this.carrito.length-1;a++){
      
        this.total=this.total+(this.carrito[a]['cantidad']*this.carrito[a]['precio']);
      }

      this.total=this.total.toFixed(2);
      
      console.log(data);
    })
  }

  AgregarCarrito(producto){

    this.carrito.find(item => item.codigo == producto.codigo).cantidad =producto.cantidad+1 ;
    this.actualizarTotal();
    console.log(this.carrito);

  }

  QuitarCarrito(producto){
    if(producto.cantidad==1){
      this.web_service.presentToast('No puede ser menor que 0');
    }else{
    this.carrito.find(item => item.codigo == producto.codigo).cantidad =producto.cantidad-1 ;
    this.actualizarTotal();
    console.log(this.carrito);
    }
    
  }

  remover(producto){

    if (this.carrito.length==1){
      this.router.pop();
    }else{
      let index = this.carrito.indexOf(producto);
    if(index > -1){
      this.carrito.splice(index, 1);
      this.actualizarTotal();
    }
    }
  }

  actualizarTotal(){
    this.total=0.00;
    for(let a=0;a<=this.carrito.length-1;a++){
      this.total=this.total+(this.carrito[a]['cantidad']*this.carrito[a]['precio']);
    }
    this.total=this.total.toFixed(2);
  }

  selectClientes(){
    this.storage.remove('carrito').then(()=>{
      this.storage.set('carrito',this.carrito).then(()=>{
        this.router.navigateForward('/fs-list-clients');
      })
    })
    
  }
  
}
