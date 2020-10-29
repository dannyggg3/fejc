import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { WebServiceService } from 'src/app/services/web-service.service';
import { finalize } from 'rxjs/operators';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-modal-clientes',
  templateUrl: './modal-clientes.page.html',
  styleUrls: ['./modal-clientes.page.scss'],
})
export class ModalClientesPage implements OnInit {
 
  @Input() tipo:string;
  @Input() item:any;

  empresa:string="";
	codigo:string="";
	sis40170id:string="";
	razonsocial:string="";
	correo:string="";
	direccion:string="";
	telefono:string="";
	usuario:string="";
  isReadOnly:boolean;
  guardar=false;
  editar=false;

  constructor(private storage:Storage,private modal:ModalController,private webService:WebServiceService) { }

  ngOnInit() {
    this.storage.get('empresa').then((val)=>{
      this.empresa=val.empresa;
      this.usuario=val.usuario;
      if(this.tipo=="GUARDAR"){
        this.guardar=true;
        this.editar=false;
      }else{
        this.isReadOnly=true;
        this.guardar=false
        this.editar=true;
        this.codigo=this.item.codigo;
        this.sis40170id=this.item.sis40170id;
        this.razonsocial=this.item.razonsocial;
        this.correo=this.item.correo;
        this.direccion=this.item.direccion;
        this.telefono=this.item.telefono;
      }
    });
    
  }

  cerrarModal(){
    this.modal.dismiss({
      salida:'cerrar'
    });
  }

  guardarArticulo(){
    this.modal.dismiss({
    salida:"datos guardados",
     });
    // if(this.codigo=="" || this.sis40170id=="" || this.razonsocial=="" || this.correo=="" || this.direccion=="" || this.telefono==""){
    //   this.webService.presentToast('Ingrese todos los campos solicitados');
    // }else{
    //   this.webService.presentLoading().then(()=>{
        
    //     this.webService.insertCliente(this.empresa, this.codigo,  this.sis40170id,  this.razonsocial, this.correo, this.direccion,  this.telefono, this.usuario).pipe(
    //         finalize(async () => {
    //             // Hide the loading spinner on success or error
    //             await this.webService.loading.dismiss();
    //         }))
    //       .subscribe((data=>{
    //         let datos:any=data
    //         if(datos.status=="Ok"){
    //           if(datos.message[0].salida=="CORRECTO"){
    //             this.webService.presentToast(datos.message[0].salida);
    //             this.modal.dismiss({
    //               salida:datos.message[0].salida
    //             });
    //           }else{
    //             this.webService.presentToast(datos.message[0].salida);
    //             this.modal.dismiss({
    //               salida:datos.message[0].salida
    //             });
    //           }
    //         }else{
    //           this.webService.presentToast(datos.message[0].salida);
    //         }
    //       }));
    // })}
  }

  editarArticulo(){
    this.modal.dismiss({
      salida:"datos guardados",
       });

  //   if(this.codigo=="" || this.sis40170id=="" || this.razonsocial=="" || this.correo=="" || this.direccion=="" || this.telefono==""){
  //     this.webService.presentToast('Ingrese todos los campos solicitados');
  //   }else{
  //     this.webService.presentLoading().then(()=>{
        
  //       this.webService.actualizarCliente(this.empresa, this.codigo,  this.sis40170id,  this.razonsocial, this.correo, this.direccion,  this.telefono, this.usuario).pipe(
  //           finalize(async () => {
  //               // Hide the loading spinner on success or error
  //               await this.webService.loading.dismiss();
  //           }))
  //         .subscribe((data=>{
  //           let datos:any=data
  //           if(datos.status=="Ok"){

  //             if(datos.message[0].salida=="CORRECTO"){
  //               this.webService.presentToast(datos.message[0].salida);
  //               this.modal.dismiss({
  //                 salida:datos.message[0].salida
  //               });
  //             }else{
  //               this.modal.dismiss({
  //                 salida:datos.message[0].salida
  //               });
  //             }
  //           }else{
  //             this.webService.presentToast(datos.message[0].salida);
  //           }
  //         }));
  //   })}

   }

}
