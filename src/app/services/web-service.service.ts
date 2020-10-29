import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { delay } from 'rxjs/operators';
import { ToastController, LoadingController, AlertController } from '@ionic/angular';
@Injectable({
  providedIn: 'root'
})
export class WebServiceService {
  loading: any;

  constructor(public toastController: ToastController,private http: HttpClient,private loadingController:LoadingController,private alertController:AlertController) { }
   ping(){
    let headers = new HttpHeaders();
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.get('https://wserp.dtiware.com/ws/ping', {headers: headers});
  }

  login(usuario:string,password:String){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');

    return this.http.get('http://51.77.215.123:8087/FacturadorWS/consultas/login?user='+usuario+'&key='+password);
  }

  datosEmpresa(empresa:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/getEmpresasDatos',JSON.stringify({"empresa":empresa}),{headers:headers});
  }

  //#########ARTICULOS###############//#

  articulos(empresa:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/getArticulos',JSON.stringify({"empresa":empresa}),{headers:headers});
  }

  insertArticulos(empresa:string, codigo:string, descripcion:string, inv40000id:string, precio:string, inv40010id:string, inv40020id:string, inv40091ice:string, valorice:string, inv40091irbpnr:string, foto:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/insArticulos',JSON.stringify({'empresa':empresa, 
    'codigo':codigo, 
    'descripcion':descripcion, 
    'inv40000id':inv40000id, 
    'precio':precio, 
    'inv40010id':inv40010id, 
    'inv40020id':inv40020id, 
    'inv40091ice':inv40091ice, 
    'valorice':valorice, 
    'inv40091irbpnr':inv40091irbpnr, 
    'foto':foto, 
    'usuario':usuario}),{headers:headers});
  }

  editarArticulo(empresa:string, codigo:string, descripcion:string, inv40000id:string, precio:string, inv40010id:string, inv40020id:string, inv40091ice:string, valorice:string, inv40091irbpnr:string, foto:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/actArticulos',JSON.stringify({
    'empresa':empresa, 
    'codigo':codigo, 
    'descripcion':descripcion, 
    'inv40000id':inv40000id, 
    'precio':precio, 
    'inv40010id':inv40010id, 
    'inv40020id':inv40020id, 
    'inv40091ice':inv40091ice, 
    'valorice':valorice, 
    'inv40091irbpnr':inv40091irbpnr, 
    'foto':foto, 
    'usuario':usuario}),{headers:headers});
  }

  eliminarArticulo(empresa:string,codigo:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/deleteArticulos',JSON.stringify({"empresa":empresa,"codigo":codigo}),{headers:headers});
  }

  //#########CLIENTES###############//#

  clientes(empresa:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/getCliPro',JSON.stringify({"empresa":empresa,"op":'1'}),{headers:headers});
  }

  insertCliente(empresa:string, codigo:string, sis40170id:string, razonsocial:string, correo:string, direccion:string, telefono:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/insClientes',JSON.stringify({
    'empresa':empresa, 
    'codigo':codigo, 
    'sis40170id':sis40170id, 
    'razonsocial':razonsocial, 
    'correo':correo, 
    'direccion':direccion, 
    'telefono':telefono, 
    'usuario':usuario}),{headers:headers});
  }

  actualizarCliente(empresa:string, codigo:string, sis40170id:string, razonsocial:string, correo:string, direccion:string, telefono:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/actCliPro',JSON.stringify({
    'empresa':empresa, 
    'codigo':codigo, 
    'sis40170id':sis40170id, 
    'razonsocial':razonsocial, 
    'correo':correo, 
    'direccion':direccion, 
    'telefono':telefono, 
    'usuario':usuario,
    'op':'1'}),{headers:headers});
  }

  eliminarCliente(empresa:string,codigo:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/deleteCliPro',JSON.stringify({
      "empresa":empresa,
      "codigo":codigo,
      "op":"1"}),{headers:headers});
  }

    //#########PROVEEDORES###############//#

    proveedores(empresa:string){
      let headers = new HttpHeaders();
      headers = headers.set('Content-Type', 'application/json; charset=utf-8');
      headers = headers.set('Accept', 'application/json; charset=utf-8');
      return this.http.post('https://wserp.dtiware.com/ws/getCliPro',JSON.stringify({"empresa":empresa,"op":'2'}),{headers:headers});
    }

    insertProveedor(empresa:string, codigo:string, sis40170id:string, razonsocial:string, correo:string, direccion:string, telefono:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/insProveedores',JSON.stringify({
    'empresa':empresa, 
    'codigo':codigo, 
    'sis40170id':sis40170id, 
    'razonsocial':razonsocial, 
    'correo':correo, 
    'direccion':direccion, 
    'telefono':telefono, 
    'usuario':usuario}),{headers:headers});
  }

  actualizarProveedor(empresa:string, codigo:string, sis40170id:string, razonsocial:string, correo:string, direccion:string, telefono:string, usuario:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/actCliPro',JSON.stringify({
    'empresa':empresa, 
    'codigo':codigo, 
    'sis40170id':sis40170id, 
    'razonsocial':razonsocial, 
    'correo':correo, 
    'direccion':direccion, 
    'telefono':telefono, 
    'usuario':usuario,
    'op':'2'}),{headers:headers});
  }

  eliminarProveedor(empresa:string,codigo:string){
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/deleteCliPro',JSON.stringify({
      "empresa":empresa,
      "codigo":codigo,
      "op":"2"}),{headers:headers});
  }

  insDocVentasM(empresa:string, cc40000id:string, cc00000id:string, fecha:string, subtotal:string, subtotal12:string, subtotal0:string, subtotalNoObj:string, subtotalExento:string, descuento:string, iva:string, total:string, cc40030id:string, comprobante:string, fechacomprobante:string, motivo:string, usuario:string, idempresa:string, op:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/insDocVentasM',JSON.stringify({
    	"empresa":empresa,
      "cc40000id":cc40000id,
      "cc00000id":cc00000id,
      "fecha":fecha,
      "subtotal":subtotal,
      "subtotal12":subtotal12,
      "subtotal0":subtotal0,
      "subtotalNoObj":subtotalNoObj,
      "subtotalExento":subtotalExento,
      "descuento":descuento,
      "iva":iva,
      "total":total,
      "cc40030id":cc40030id,
      "comprobante":comprobante,
      "fechacomprobante":fechacomprobante,
      "motivo":motivo,
      "usuario":usuario,
      "idempresa":idempresa,
      "op":op
    }),{headers:headers});
  }

  insDocVentasD(empresa:string, documento:string, cc40000id:string, inv00000id:string, cantidad:string, precio:string, descuento:string, usuario:string, idempresa:string)
  {
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/json; charset=utf-8');
    headers = headers.set('Accept', 'application/json; charset=utf-8');
    return this.http.post('https://wserp.dtiware.com/ws/insDocVentasD',JSON.stringify({
      "empresa":empresa,
      "documento":documento,
      "cc40000id":cc40000id,
      "inv00000id":inv00000id,
      "cantidad":cantidad,
      "precio":precio,
      "descuento":descuento,
      "usuario":usuario,
      "idempresa":idempresa
    }),{headers:headers});
  }

  

  async presentToast(mensaje:string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000
    });
    toast.present();
  }

  async presentLoading() {
    this.loading = await this.loadingController.create({
        message: 'Loading...'
    });
  await this.loading.present();
}

 async presentAlertConfirm() {
    

}

}
