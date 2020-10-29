import { MenuController, NavController } from '@ionic/angular';
import { WebServiceService } from './../../services/web-service.service';
import { Component, OnInit } from '@angular/core';
import { catchError, finalize } from 'rxjs/operators';
import { Storage } from '@ionic/storage';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  ping:any;
  Empresa:string='';
  Usuario:string='';
  Password:string='';
  Datos:any=[];

  constructor(private webService:WebServiceService,private menu:MenuController,private storage:Storage,private router:NavController) { 
    this.menu.enable(false,'first');
      // this.webService.presentLoading().then(()=>{
      //   this.webService.ping().pipe(
      //     finalize(async () => {
      //         await this.webService.loading.dismiss();
      //     }))
      //     .subscribe((data=>{
      //       this.ping=data;
      //       if(this.ping.status=='Correcto'){
      //         this.webService.presentToast(this.ping.message);
      //       }else{
      //         this.webService.presentToast('No existe conexion al servidor');
      //       }
      //     }));
      // })
  }

  ngOnInit() {
  }

  doRefresh(event) {
    // this.webService.ping()
    //     .subscribe((data=>{
    //       this.ping=data;
    //       if(this.ping.status=='Correcto'){
    //         this.webService.presentToast(this.ping.message);
    //         event.target.complete();
    //       }else{
    //         this.webService.presentToast('No existe conexion al servidor');
    //         event.target.complete();
    //       }
    //     }));
  }

loginUser(){
  
  if( this.Password=="" || this.Usuario==""){
    this.webService.presentToast('Ingrese todos los campos solicitados');
  }else{
    this.webService.presentLoading().then(()=>{
        this.webService.login(this.Usuario,this.Password).pipe(
          catchError(async (error)=>{
            await this.webService.loading.dismiss();
            this.webService.presentToast("Error de servidor:  "+error.error.text);
          }),
          finalize(async () => {

              // Hide the loading spinner on success or error
              await this.webService.loading.dismiss();
          }))
        .subscribe((data=>{
          console.log(data);
          let datos:any=data
          console.log(datos.idUsuario);
          
          if(datos.idUsuario == null){
              this.webService.presentToast("Error de usuario y/o clave");
          }else{
              this.storage.set('datos',datos).then(()=>{
              this.router.navigateRoot('/agencias');

            });
          }
              
        }));
  })}
  }
}

