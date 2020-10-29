import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { AlertController, ModalController } from '@ionic/angular';
import { FsModalMetodosPagoPage } from '../fs-modal-metodos-pago/fs-modal-metodos-pago.page';
import { WebServiceService } from 'src/app/services/web-service.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-fs-form-cabecera',
  templateUrl: './fs-form-cabecera.page.html',
  styleUrls: ['./fs-form-cabecera.page.scss'],
})
export class FsFormCabeceraPage implements OnInit {

  cliente:string;
  productos=[];
  metodos=[];
  datos_adicionales=[];
  totalForm=0;
  metodo_pago="";
  valor:string;
  tiempo:string;
  plazo:string;
  cc00000id:string;

  subtotal:any;
  descuento=0;
  iva:any;
  total:any;


  constructor(private storage:Storage,
    private alertController:AlertController,
    private modal:ModalController,
    private web_service:WebServiceService,
    private webService:WebServiceService) { }

  ngOnInit() {
    this.storage.get('carrito').then((carrito)=>{

      this.subtotal=0.00;
      this.descuento=0.00;
      this.iva=0.00;
      this.total=0.00;

     this.productos=carrito;
     for(let i=0;i<=this.productos.length-1;i++){
      this.subtotal=this.subtotal+(this.productos[i]['cantidad']*this.productos[i]['precio']);
     }
     this.iva=this.subtotal*0.12;
     this.total=this.subtotal+this.iva;

     this.subtotal=this.subtotal.toFixed(2);
   
      this.iva=this.iva.toFixed(2);
     this.total=this.total.toFixed(2);
      console.log(carrito);
      this.storage.get('cliente').then((cliente)=>{
        console.log(cliente)
        this.cliente=cliente.codigo+' - '+cliente.razonsocial
        this.cc00000id=cliente.codigo;
      })
    })
  }

  async presentAlertPrompt(producto) {
    const alert = await this.alertController.create({
      header: producto.descripcion,
      inputs: [
       
        {
          name: 'Precio',
          type: 'text',
          id: 'precio',
          value: producto.precio
        },
        {
          name: 'Cantidad',
          type: 'number',
          id: 'cantidad',
          value: producto.cantidad
        }
        
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Confirm Cancel');
          }
        }, {
          text: 'Ok',
          handler: (data) => {

            this.productos.find(item => item.codigo == producto.codigo).precio =data.Precio ;
            this.productos.find(item => item.codigo == producto.codigo).cantidad =data.Cantidad ;
            this.actualizarTotales();
          }
        }
      ]
    });

    await alert.present();
  }

  actualizarTotales(){
    this.subtotal=0.00;
    this.descuento=0.00;
    this.iva=0.00;
    this.total=0.00;

    for(let i=0;i<=this.productos.length-1;i++){
          this.subtotal=this.subtotal+(this.productos[i]['cantidad']*this.productos[i]['precio']);
     }
     this.iva=this.subtotal*0.12;
     this.total=this.subtotal+this.iva;

     this.subtotal=this.subtotal.toFixed(2);
   
     this.iva=this.iva.toFixed(2);
     this.total=this.total.toFixed(2);

  }

  
    onChange(evento){
      console.log(evento.detail) 
    } 


    async abrirModal(){
      const modal = await this.modal.create({
         component: FsModalMetodosPagoPage,
         componentProps: {
         }
       });
       await modal.present();
       await modal.onDidDismiss().then((data)=>{
          
        let metodos:any=data.data;
          if(metodos.salida=="cerrar"){
            this.web_service.presentToast('No eligió un método');
          }else if(metodos.salida=="guardar"){
            let metodo={
              metodo:metodos.metodo,
              valor:metodos.valor,
              tiempo:metodos.tiempo,
              plazo:metodos.plazo
            }
            this.metodos.push(metodo);
            console.log(metodos);
          }
       });
     }

     async editarMetodoPago(metodo) {
      const alert = await this.alertController.create({
        header: metodo.metodo.descripcion,
        inputs: [
         
          {
            name: 'Valor',
            label:'Valor',
            type: 'text',
            id: 'precio',
            value: metodo.valor
          },
          {
            name: 'Tiempo',
            label:'Tiempo',
            type: 'number',
            id: 'cantidad',
            value: metodo.tiempo
          },
          {
            name: 'Plazo',
            label:'Plazo',
            type: 'number',
            id: 'cantidad',
            value: metodo.plazo
          }
          
        ],
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              console.log('Confirm Cancel');
            }
          }, {
            text: 'Ok',
            handler: (data) => {
  
              this.metodos.find(item => item.metodo == metodo.metodo).valor =data.Valor ;
              this.metodos.find(item => item.metodo == metodo.metodo).tiempo =data.Tiempo ;
              this.metodos.find(item => item.metodo == metodo.metodo).plazo =data.Plazo ;
             
            }
          }
        ]
      });
  
      await alert.present();
    }

    async insertDatosAdicionales(){
      const alert = await this.alertController.create({
        header: 'Datos adicionales',
        inputs: [
         
          {
            name: 'Nombre',
            label:'Nombre',
            type: 'text',
            id: 'nombre',
            placeholder:"Nombre"
          },
          {
            name: 'Descripcion',
            label:'Descripcion',
            type: 'text',
            id: 'descripcion',
            placeholder:'Descripción'
          }
        ],
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              console.log('Confirm Cancel');
            }
          }, {
            text: 'Ok',
            handler: (data) => {
              let datos={
                nombre:data.Nombre,
                descripcion:data.Descripcion
              }
              this.datos_adicionales.push(datos);
            }
          }
        ]
      });
      await alert.present();
    }


   async editarDatoAdicional(datos_adicionales){
      const alert = await this.alertController.create({
        header: 'Datos Adicionales',
        inputs: [
          {
            name: 'Nombre',
            label:'Nombre',
            type: 'text',
            id: 'nombre',
            value:datos_adicionales.nombre
          },
          {
            name: 'Descripcion',
            label:'Descripcion',
            type: 'text',
            id: 'descripcion',
            value:datos_adicionales.descripcion
          }
        ],
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              console.log('Confirm Cancel');
            }
          }, {
            text: 'Ok',
            handler: (data) => {
              this.datos_adicionales.find(item => item == datos_adicionales).nombre =data.Nombre ;
              this.datos_adicionales.find(item => item == datos_adicionales).descripcion =data.Descripcion ;
            }
          }
        ]
      });
      await alert.present();
    }

    guardarFactura(){
      this.storage.get('empresa').then((carrito)=>{
        console.log(carrito);

        // this.webService.presentLoading().then(()=>{
        // this.webService.insDocVentasM(carrito.empresa,'1',this.cc00000id,'CURDATE()',this.subtotal,this.subtotal,'0','0','0',this.descuento.toString(),this.iva,this.total,'','','','',carrito.usuario,carrito.datos.id,'1').pipe(
        //     finalize(async () => {
        //         // Hide the loading spinner on success or error
        //         await this.webService.loading.dismiss();
        //     }))
        //   .subscribe((data=>{
        //     let datos:any=data
        //     if(datos.status=="Ok"){

        //       let numeroFactura=datos.message[0].numero;

        //       console.log(numeroFactura);
        //       console.log(datos);
              

        //       for (let a=0;a<=this.productos.length-1;a++){

        //         console.log(this.productos[a].codigo);
        //           this.webService.insDocVentasD(carrito.empresa,numeroFactura,'3',this.productos[a].codigo,this.productos[a].cantidad,this.productos[a].precio,'0',carrito.usuario,carrito.datos.id).
                      
        //             subscribe((dataDetalle=>{
        //               console.log(dataDetalle);
        //             }));
        //       }
        //     }else{
        //       this.webService.presentToast(datos.message[0].salida);
        //     }
        //   }));
        // })

      });
    
    
 }
}
