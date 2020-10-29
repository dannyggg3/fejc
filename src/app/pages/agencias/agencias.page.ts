import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-agencias',
  templateUrl: './agencias.page.html',
  styleUrls: ['./agencias.page.scss'],
})
export class AgenciasPage implements OnInit {

  listaAgenciaUsuario:any=[];
  esqueleto=true;


  constructor(private storage:Storage,private menu:MenuController) {
    this.menu.enable(true,'first');
   }

  ngOnInit() {
    this.esqueleto=true;
    this.storage.get('datos').then((datos)=>{
      this.listaAgenciaUsuario=datos.listaAgenciaUsuario;
     
    })

    setTimeout(() => {
      this.esqueleto=false;
  },3000);
  }

  agencia(item){
    console.log(item);

    this.storage.set("agencia",item).then(()=>{
      
    });
    
  }

}
