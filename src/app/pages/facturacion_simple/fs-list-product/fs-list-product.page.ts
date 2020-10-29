

import { Component, OnInit } from '@angular/core';
import { finalize, count } from 'rxjs/operators';
import { ModalController, AlertController, MenuController, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { WebServiceService } from 'src/app/services/web-service.service';

import { Router } from '@angular/router';


@Component({
  selector: 'app-fs-list-product',
  templateUrl: './fs-list-product.page.html',
  styleUrls: ['./fs-list-product.page.scss'],
})
export class FsListProductPage implements OnInit {
  wsarticulos={
    "status": "Ok",
    "total": 8,
    "message": [
        {
            "codigo": "24323",
            "descripcion": "TECLADO GENIUS GAMER 23",
            "precio": "12.50",
            "stock": "soporte@gmail.com",
            "direccion": "AMBATO",
            "cantidad": "0",
            "estado": "0"
        },
        {
          "codigo": "21326",
          "descripcion": "MOUSE GENIUS GAMER 23",
          "precio": "10.50",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "28723",
          "descripcion": "FLASH MEMORY KINSTON 4GB",
          "precio": "10",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "98423",
          "descripcion": "IMPRESORA CANNON",
          "precio": "157",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "99324",
          "descripcion": "LAPTOP HP I7 TF456",
          "precio": "540",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "63324",
          "descripcion": "MOUSE HP ",
          "precio": "15.50",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "64320",
          "descripcion": "MONITOR LG 24PL 6778",
          "precio": "85",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        },
        {
          "codigo": "64547",
          "descripcion": "PAD MAOUSE ",
          "precio": "5",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "cantidad": "0",
          "estado": "0"
        }
    ]
};
  articulos:any;
  contacts:any[]=[];
  groupedContacts:any = [];
  letras = [];
  numArticulos=0;
  textoBuscar="";
  esqueleto=true;
  carrito = [
   
  ];

  

constructor(private storage:Storage,private menu:MenuController,private web_service:WebServiceService,private modal:ModalController,private alertController:AlertController,
  private router:Router) {
  this.menu.enable(true,'first');
}

  ngOnInit() {
    this.esqueleto=true;
    this.esqueleto=true;
this.articulos=this.wsarticulos;
        console.log(this.articulos.status);
this.groupedContacts = [];
            this.letras = [];
            this.contacts=[];
           this.contacts.push(...this.articulos.message);
           this.numArticulos=this.articulos.total;
           this.groupContacts(this.contacts);

           setTimeout(() => {
            
            this.esqueleto=false;

        },3000);

      // this.storage.get('empresa').then((val) => {
      //   this.web_service.articulos(val.empresa).pipe(
      //     finalize(async () => {
      //       this.esqueleto=false;
      //     }))
      //     .subscribe((data=>{
      //       console.log(data);
            
      //       this.articulos=data;
      //       if(this.articulos.status=='Ok'){
      //         if(this.articulos.message=="No Hay datos."){
      //           this.web_service.presentToast(this.articulos.message);
      //         }else{
      //           //lenar los articulos en el array
      //           this.groupedContacts = [];
      //           this.letras = [];
      //           this.contacts=[];
      //          this.contacts.push(...this.articulos.message);
      //          this.numArticulos=this.articulos.total;

      //          console.log('contacts');
      //          console.log(this.contacts);
      //          this.groupContacts(this.contacts);
      //         }
      //       }else{
      //         this.web_service.presentToast(this.articulos.message);
      //       }
      //     }));
      // });

   

   
    

  }

  doRefresh(event) {
    this.esqueleto=true;
    this.esqueleto=true;
this.articulos=this.wsarticulos;
        console.log(this.articulos.status);
this.groupedContacts = [];
            this.letras = [];
            this.contacts=[];
           this.contacts.push(...this.articulos.message);
           this.numArticulos=this.articulos.total;
           this.groupContacts(this.contacts);

           setTimeout(() => {
            
            this.esqueleto=false;

        },3000);
    // this.esqueleto=true;
    // this.storage.get('empresa').then((val) => {
    //   this.web_service.articulos(val.empresa).pipe(
    //     finalize(async () => {
    //       this.esqueleto=false;
    //     }))
    //     .subscribe((data=>{
    //       console.log(data);
    //       this.articulos=data;
    //       if(this.articulos.status=='Ok'){
    //         if(this.articulos.message=="No Hay datos."){
    //           this.web_service.presentToast(this.articulos.message);
    //           event.target.complete();
    //         }else{
    //           this.groupedContacts = [];
    //           this.letras = [];
    //           this.contacts=[];
    //           //lenar los articulos en el array
    //          this.contacts.push(...this.articulos.message);
    //          this.numArticulos=this.articulos.total;
    //          this.groupContacts(this.contacts);
    //          event.target.complete();
    //         }
    //       }else{
    //         this.web_service.presentToast(this.articulos.message);
    //         this.groupedContacts = [];
    //         console.log(this.groupedContacts);
    //         event.target.complete();
    //       }
    //     }));
    // });
  }

  groupContacts(contacts){
    for(let i=0;i<=this.numArticulos-1;i++){
      let a:string=contacts[i]['descripcion'];
      if(!this.letras.find(item => item ===a.substring(0,1))){
        this.letras.push(a.substring(0,1));
        let newGroup = {
          letter: a.substring(0,1),
          contacts: [],
          items: [],
      };
        for(let j=0;j<=this.numArticulos-1;j++){
          let b =contacts[j]['descripcion'];
          if(a.substring(0,1)==b.substring(0,1)){
            newGroup.contacts.push(b)
            newGroup.items.push(contacts[j])
          }
      }
      this.groupedContacts.push(newGroup);
      }
    }
  }

  // async abrirModal(){
  //  const modal = await this.modal.create({
  //     component: ModalArticulosPage,
  //     componentProps: {
  //       tipo: 'GUARDAR',
  //       item:""
  //     }
  //   });
  //   await modal.present();
  //   await modal.onDidDismiss().then((data)=>{
  //     if(data.data.salida==="CORRECTO"){
  //       this.ngOnInit();
  //     }
  //   });
  // }

  buscar(eveto){
    this.textoBuscar=eveto.detail.value;
  }

  agregarCarrito(producto,index){
   
let cantidad ={
  codigo:producto.codigo,
  descripcion:producto.descripcion,
  inv40000id:producto.inv40000id,
  precio:producto.precio,
  inv40010id:producto.inv40010id,
  inv40020id:producto.inv40020id,
  inv40091ice:producto.inv40091ice,
  valorice:producto.valorice,
  inv40091irbpnr:producto.inv40091irbpnr,
  foto:producto.foto,
  cantidad:1,
  estado:'1'
};


    if (this.carrito.find(item => item.codigo == producto.codigo)){
      this.web_service.presentToast('YA EXISTE EL PRODUCTO EN EL CARRITO');
      
    }else{

      this.groupedContacts[index]['items'].find(item => item.codigo == producto.codigo).estado= '1';
      this.carrito.push(cantidad);
      this.web_service.presentToast('ITEM AGREGADO');
    }

  }

  quitarCarrito(producto,index){

   for(let i=0;i<=this.carrito.length-1;i++){

    let remover = this.carrito[i]['codigo'].indexOf(producto.codigo);
    if(remover > -1){
      this.carrito.splice(remover, 1);
      this.web_service.presentToast('ITEM REMOVIDO');
    }

   }
    
    this.groupedContacts[index]['items'].find(item => item.codigo == producto.codigo).estado= '0';

            
  }

irCarrito(){

  if(this.carrito.length > 0 ){
    this.storage.set('carrito',this.carrito).then(()=>{
      this.router.navigateByUrl('/cart')
    });
  }else{
    this.web_service.presentToast('No existen items en el carrito');
  }
 

}

}
