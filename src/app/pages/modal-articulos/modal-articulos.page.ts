import { WebServiceService } from './../../services/web-service.service';
import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { finalize } from 'rxjs/operators';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-modal-articulos',
  templateUrl: './modal-articulos.page.html',
  styleUrls: ['./modal-articulos.page.scss'],
})
export class ModalArticulosPage implements OnInit {

  @Input() tipo:string;
  @Input() item:any;

    empresa:string="";
    Codigo:string="";
    Descripcion:string="";
    inv40000id:string="UND";
    Precio:string;
    inv40010id:string="";
    inv40020id:string="";
    inv40091ice:string="";
    valorice:string="";
    inv40091irbpnr:string="";
    foto:string="";
    usuario:string="";
    isReadOnly:boolean;
    guardar=false;
    editar=false;

  constructor(private storage:Storage ,private modal:ModalController,private webService:WebServiceService) {
   }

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
        this.Codigo=this.item.codigo;
        this.Descripcion=this.item.descripcion;
        this.Precio=this.item.precio;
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
      salida:"Datos guardados"
    });

    // if(this.Codigo=="" || this.Descripcion=="" || this.Precio==""){
    //   this.webService.presentToast('Ingrese todos los campos solicitados');
    // }else{
    //   this.webService.presentLoading().then(()=>{
        
    //     this.webService.insertArticulos(this.empresa, this.Codigo,  this.Descripcion,  this.inv40000id, this.Precio, this.inv40010id,  this.inv40020id, this.inv40091ice, this.valorice,  this.inv40091irbpnr,  this.foto, this.usuario).pipe(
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
      salida:"Datos guardados"
    });

    // if(this.Codigo=="" || this.Descripcion=="" || this.Precio==""){
    //   this.webService.presentToast('Ingrese todos los campos solicitados');
    // }else{
    //   this.webService.presentLoading().then(()=>{
        
    //     this.webService.editarArticulo(this.empresa, this.Codigo,  this.Descripcion,  this.inv40000id, this.Precio, this.inv40010id,  this.inv40020id, this.inv40091ice, this.valorice,  this.inv40091irbpnr,  this.foto, this.usuario).pipe(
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
  

}
