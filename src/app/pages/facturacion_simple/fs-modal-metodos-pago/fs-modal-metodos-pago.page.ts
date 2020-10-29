import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { WebServiceService } from 'src/app/services/web-service.service';

@Component({
  selector: 'app-fs-modal-metodos-pago',
  templateUrl: './fs-modal-metodos-pago.page.html',
  styleUrls: ['./fs-modal-metodos-pago.page.scss'],
})
export class FsModalMetodosPagoPage implements OnInit {

    metodo:string="";
    valor:string="";
    tiempo:string="";
    plazo:string="";

    metodos=[
      { valor:"01",descripcion:'SIN UTILIZACIÓN DEL SISTEMA FINANCIERO'},
      { valor:"15",descripcion:'COMPENSACIÓN DE DEUDAS'},
      { valor:"16",descripcion:'TARJETA DE DÉBITO'},
      { valor:"17",descripcion:'DINERO ELECTRÓNICO'},
      { valor:"18",descripcion:'TARJETA PREPAGO'},
      { valor:"19",descripcion:'TARJETA DE CRÉDITO'},
      { valor:"20",descripcion:'OTROS CON UTILIZACIÓN DEL SISTEMA FINANCIERO'},
      { valor:"21",descripcion:'ENDOSO DE TÍTULOS'}
    ]
   

  constructor(private modal:ModalController,private webservice:WebServiceService) { }

  ngOnInit() {
  }

  cerrarModal(){
    this.modal.dismiss({
      salida:'cerrar'
    });
  }

  guardar(){
    if(this.metodo=="" || this.valor=="" || this.tiempo=="" || this.plazo==""){
      this.webservice.presentToast('Revise que todos los campoes esten completos');
    }else{
      let index:number = this.metodos.indexOf(this.metodos.find(x => x.valor == this.metodo));
      this.modal.dismiss({
        salida:'guardar',
        metodo:this.metodos[index],
        valor:this.valor,
        tiempo:this.tiempo,
        plazo:this.plazo
      });
    }
  }
}
