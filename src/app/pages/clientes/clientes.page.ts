import { Component, OnInit } from '@angular/core';
import { WebServiceService } from 'src/app/services/web-service.service';
import { ModalController, AlertController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { ModalClientesPage } from '../modal-clientes/modal-clientes.page';
import { Storage } from '@ionic/storage';
@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
})
export class ClientesPage implements OnInit {
 
    wsclientes={
      "status": "Ok",
      "total": 8,
      "message": [
          {
              "codigo": "0103206223001",
              "sis40170id": "04",
              "razonsocial": "PRUEBA CONTROL",
              "correo": "soporte@gmail.com",
              "direccion": "AMBATO",
              "telefono": "032762099",
              "usuario": "demo"
          },
          {
              "codigo": "0401808969001",
              "sis40170id": "04",
              "razonsocial": "PEPITO PEREZ",
              "correo": "soporte@gmail.com",
              "direccion": "QUITO",
              "telefono": "0983627634",
              "usuario": "demo"
          },
          {
              "codigo": "0504353210",
              "sis40170id": "05",
              "razonsocial": "DANNY GARCIA",
              "correo": "dannyggg23@gmail.com",
              "direccion": "LATACUNGA",
              "telefono": "",
              "usuario": "demo"
          },
          {
              "codigo": "1800882241001",
              "sis40170id": "04",
              "razonsocial": "PLASTICAUCHO INDUSTRIAL",
              "correo": "plasticaucho@hotmail.com",
              "direccion": "PARQUE INDUSTRIAL",
              "telefono": "",
              "usuario": "demo"
          },
          {
              "codigo": "1804373197001",
              "sis40170id": "04",
              "razonsocial": "BANCO PICHINCHA",
              "correo": "dascrop05@gmail.com",
              "direccion": "ambato",
              "telefono": "",
              "usuario": "demo"
          },
          {
              "codigo": "1804758934",
              "sis40170id": "05",
              "razonsocial": "REYES VACA JOSE GABRIEL",
              "correo": "jgabrielreyesv@gmail.com",
              "direccion": "LOS CIPRESES Y MOISES SANCHEZ",
              "telefono": "032762015",
              "usuario": "demo"
          },
          {
              "codigo": "1804758934001",
              "sis40170id": "04",
              "razonsocial": "gmail",
              "correo": "greyes@gmail.com",
              "direccion": "LOS CIPRESES Y MOISES SANCHEZ",
              "telefono": "032762119",
              "usuario": "gmail"
          },
          {
              "codigo": "9999999999999",
              "sis40170id": "07",
              "razonsocial": "CONSUMIDOR FINAL",
              "correo": "efacturasconsumidor@gmail.com",
              "direccion": "AMBATO",
              "telefono": "9999999",
              "usuario": "admin"
          }
      ]
  };
    clientes:any;
    contacts:any[]=[];
    groupedContacts = [];
    letras = [];
    numClientes=0;
    textoBuscar="";
    esqueleto=true;

  constructor(private storage:Storage,private web_service:WebServiceService,private modal:ModalController,private alertController:AlertController) { }

  ngOnInit() {
    // this.storage.get('empresa').then((val)=>{

    // })
     this.esqueleto=true;
    // this.storage.get('empresa').then((val)=>{
    // this.web_service.clientes(val.empresa).pipe(
    //   finalize(async () => {
    //     this.esqueleto=false;
    //   }))
    //   .subscribe((data=>{
    //     console.log(data);
        this.clientes=this.wsclientes;
        console.log(this.clientes.status);
        // if(this.clientes.status=='Ok'){
        //   if(this.clientes.message=="No Hay datos."){
        //     this.web_service.presentToast(this.clientes.message);
        //   }else{
            this.groupedContacts = [];
            this.letras = [];
            this.contacts=[];
           this.contacts.push(...this.clientes.message);
           this.numClientes=this.clientes.total;
           this.groupContacts(this.contacts);

           setTimeout(() => {
            
            this.esqueleto=false;

        },3000);
    //       }
    //     }else{
    //       this.web_service.presentToast(this.clientes.message);
    //     }
    //   }));
    // });
  }

  doRefresh(event) {
    this.esqueleto=true;
  this.clientes=this.wsclientes;
        console.log(this.clientes.status);
this.groupedContacts = [];
            this.letras = [];
            this.contacts=[];
           this.contacts.push(...this.clientes.message);
           this.numClientes=this.clientes.total;
           this.groupContacts(this.contacts);
           setTimeout(() => {
            
            this.esqueleto=false;

        },3000);
    // this.esqueleto=true;
    // this.storage.get('empresa').then((val)=>{
    //   this.web_service.clientes(val.empresa).pipe(
    //     finalize(async () => {
    //       this.esqueleto=false;
    //     }))
    //     .subscribe((data=>{
    //       console.log(data);
    //       this.clientes=data;
    //       if(this.clientes.status=='Ok'){
    //         if(this.clientes.message=="No Hay datos."){
    //           this.web_service.presentToast(this.clientes.message);
    //           event.target.complete();
    //         }else{
    //           this.groupedContacts = [];
    //           this.letras = [];
    //           this.contacts=[];
    //          this.contacts.push(...this.clientes.message);
    //          this.numClientes=this.clientes.total;
    //          this.groupContacts(this.contacts);
    //          event.target.complete();
    //         }
    //       }else{
    //         this.web_service.presentToast(this.clientes.message);
    //         this.groupedContacts = [];
    //         console.log(this.groupedContacts);
    //         event.target.complete();
    //       }
    //     }));
    // })
    
  }

  groupContacts(contacts){
    for(let i=0;i<=this.numClientes-1;i++){
      let a:string=contacts[i]['razonsocial'];
      if(!this.letras.find(item => item ===a.substring(0,1))){
        this.letras.push(a.substring(0,1));
        let newGroup = {
          letter: a.substring(0,1),
          contacts: [],
          items: [],
      };
        for(let j=0;j<=this.numClientes-1;j++){
          let b =contacts[j]['razonsocial'];
          if(a.substring(0,1)==b.substring(0,1)){
            newGroup.contacts.push(b)
            newGroup.items.push(contacts[j])
          }
      }
      this.groupedContacts.push(newGroup);
      console.log(this.groupedContacts)
      }
    }
  }

  async abrirModal(){
   const modal = await this.modal.create({
      component: ModalClientesPage,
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
    component: ModalClientesPage,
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
            // this.storage.get('empresa').then((val)=>{
            //   this.web_service.presentLoading().then(()=>{
            //     this.web_service.eliminarCliente(val.empresa,item.codigo).pipe(
            //         finalize(async () => {
            //             await this.web_service.loading.dismiss();
            //         }))
            //       .subscribe((data=>{
            //         let datos:any=data
            //         if(datos.status=="Ok"){
            //           if(datos.message[0].salida=="CORRECTO. ELIMINADO"){
            //             this.ngOnInit();
            //           this.web_service.presentToast(datos.message[0].salida);
                      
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
