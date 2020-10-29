import { ModalArticulosPage } from './../modal-articulos/modal-articulos.page';
import { WebServiceService } from './../../services/web-service.service';
import { Component, OnInit } from '@angular/core';
import { finalize, count } from 'rxjs/operators';
import { ModalController, AlertController, MenuController } from '@ionic/angular';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-articulos',
  templateUrl: './articulos.page.html',
  styleUrls: ['./articulos.page.scss'],
})
export class ArticulosPage implements OnInit {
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
            "telefono": "032762099",
            "usuario": "demo"
        },
        {
          "codigo": "24323",
          "descripcion": "MOUSE GENIUS GAMER 23",
          "precio": "10.50",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "28723",
          "descripcion": "FLASH MEMORY KINSTON 4GB",
          "precio": "10",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "98423",
          "descripcion": "IMPRESORA CANNON",
          "precio": "157",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "99324",
          "descripcion": "LAPTOP HP I7 TF456",
          "precio": "540",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "63324",
          "descripcion": "MOUSE HP ",
          "precio": "15.50",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "64320",
          "descripcion": "MONITOR LG 24PL 6778",
          "precio": "85",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        },
        {
          "codigo": "64547",
          "descripcion": "PAD MAOUSE ",
          "precio": "5",
          "stock": "soporte@gmail.com",
          "direccion": "AMBATO",
          "telefono": "032762099",
          "usuario": "demo"
        }
    ]
};
    articulos:any;
    contacts:any[]=[];
    groupedContacts = [];
    letras = [];
    numArticulos=0;
    textoBuscar="";
    esqueleto=true;

  constructor(private storage:Storage,private menu:MenuController,private web_service:WebServiceService,private modal:ModalController,private alertController:AlertController) {
    this.menu.enable(true,'first');
  }

  ngOnInit() {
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
    //         }else{
    //           //lenar los articulos en el array
    //           this.groupedContacts = [];
    //           this.letras = [];
    //           this.contacts=[];
    //          this.contacts.push(...this.articulos.message);
    //          this.numArticulos=this.articulos.total;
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

  async abrirModal(){
   const modal = await this.modal.create({
      component: ModalArticulosPage,
      componentProps: {
        tipo: 'GUARDAR',
        item:""
      }
    });
    await modal.present();
    await modal.onDidDismiss().then((data)=>{
      if(data.data.salida==="CORRECTO"){
        this.ngOnInit();
      }
    });
  }

async editar(item){
  const modal = await this.modal.create({
    component: ModalArticulosPage,
    componentProps: {
      tipo: 'EDITAR',
      item: item,
    }
  });
  await modal.present();
  await modal.onDidDismiss().then((data)=>{
    if(data.data.salida==="CORRECTO"){
      this.ngOnInit();
    }
  });
  }

  async eliminar(item){
    console.log(item)
    const alert = await this.alertController.create({
      header: 'Confirmar!',
      message: 'Esta seguro de <strong>eliminar este elemento?</strong>!!!',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: (blah) => {
             return false;
          }
        }, {
          text: 'Okay',
          handler: () => {
            // this.storage.get('empresa').then((val) => {
            //   this.web_service.presentLoading().then(()=>{
            //     this.web_service.eliminarArticulo(val.empresa,item.codigo).pipe(
            //         finalize(async () => {
            //             await this.web_service.loading.dismiss();
            //         }))
            //       .subscribe((data=>{
            //         let datos:any=data
            //         if(datos.status=="Ok"){
            //           if(datos.message[0].salida=="CORRECTO. ELIMINADO"){
            //             this.ngOnInit();
            //            this.web_service.presentToast(datos.message[0].salida);
            //           }
            //         }else{
            //           this.web_service.presentToast(datos.message[0].salida);
            //         }
            //       }));
            // });
            // });
        }
          }
      ]
    });
    await alert.present();
  }
  buscar(eveto){
    this.textoBuscar=eveto.detail.value;
  }
}
