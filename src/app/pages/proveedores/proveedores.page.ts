import { Component, OnInit } from '@angular/core';
import { WebServiceService } from 'src/app/services/web-service.service';
import { ModalController, AlertController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { ModalProveedoresPage } from '../modal-proveedores/modal-proveedores.page';
import { Storage } from '@ionic/storage';
@Component({
  selector: 'app-proveedores',
  templateUrl: './proveedores.page.html',
  styleUrls: ['./proveedores.page.scss'],
})
export class ProveedoresPage implements OnInit {
    proveedores:any;
    contacts:any[]=[];
    groupedContacts = [];
    letras = [];
    numProveedores=0;
    textoBuscar="";
    esqueleto=true;


  constructor(private storage:Storage,private web_service:WebServiceService,private modal:ModalController,private alertController:AlertController) { }

  ngOnInit() {
    this.esqueleto=true;
    this.storage.get('empresa').then((val)=>{
      this.web_service.proveedores(val.empresa).pipe(
        finalize(async () => {
          this.esqueleto=false;
        }))
        .subscribe((data=>{
          console.log(data);
          this.proveedores=data;
          if(this.proveedores.status=='Ok'){
            if(this.proveedores.message=="No Hay datos."){
              this.web_service.presentToast(this.proveedores.message);
            }else{
              this.groupedContacts = [];
              this.letras = [];
              this.contacts=[];
             this.contacts.push(...this.proveedores.message);
             this.numProveedores=this.proveedores.total;
             this.groupContacts(this.contacts);
            }
          }else{
            this.web_service.presentToast(this.proveedores.message);
          }
        }));
    })
   
  }

  doRefresh(event) {
    this.esqueleto=true;
     this.storage.get('empresa').then((val)=>{
      this.web_service.proveedores(val.empresa).pipe(
        finalize(async () => {
          this.esqueleto=false;
        }))
        .subscribe((data=>{
          console.log(data);
          this.proveedores=data;
          if(this.proveedores.status=='Ok'){
            if(this.proveedores.message=="No Hay datos."){
              this.web_service.presentToast(this.proveedores.message);
              event.target.complete();
            }else{
              this.groupedContacts = [];
              this.letras = [];
              this.contacts=[];
             this.contacts.push(...this.proveedores.message);
             this.numProveedores=this.proveedores.total;
             this.groupContacts(this.contacts);
             event.target.complete();
            }
          }else{
            this.web_service.presentToast(this.proveedores.message);
            this.groupedContacts = [];
            console.log(this.groupedContacts);
            event.target.complete();
          }
        }));
    });   
  }

  groupContacts(contacts){
    for(let i=0;i<=this.numProveedores-1;i++){
      let a:string=contacts[i]['razonsocial'];
      if(!this.letras.find(item => item ===a.substring(0,1))){
        this.letras.push(a.substring(0,1));
        let newGroup = {
          letter: a.substring(0,1),
          contacts: [],
          items: [],
      };
        for(let j=0;j<=this.numProveedores-1;j++){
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
      component: ModalProveedoresPage,
      componentProps: {
        tipo: 'GUARDAR',
        item:""
      }
    });
    await modal.present();
    await modal.onDidDismiss().then((data)=>{
      ////window.location.reload();
      if(data.data.salida==="CORRECTO"){
        this.ngOnInit();
      }
    });
  }

async editar(item){
  const modal = await this.modal.create({
    component: ModalProveedoresPage,
    componentProps: {
      tipo: 'EDITAR',
      item: item,
    }
  });
  await modal.present();
  await modal.onDidDismiss().then((data)=>{
    ////window.location.reload();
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
                              this.storage.get('empresa').then((val)=>{
                                this.web_service.presentLoading().then(()=>{
                                  this.web_service.eliminarProveedor(val.empresa,item.codigo).pipe(
                                      finalize(async () => {
                                          await this.web_service.loading.dismiss();
                                      }))
                                    .subscribe((data=>{
                                      let datos:any=data
                                      if(datos.status=="Ok"){
                                        if(datos.message[0].salida=="CORRECTO. ELIMINADO"){
                                          this.ngOnInit();
                                        this.web_service.presentToast(datos.message[0].salida);
                                        
                                        }
                                      }else{
                                        this.web_service.presentToast(datos.message[0].salida);
                                      }
                                    }));
                              });
                              });
           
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
