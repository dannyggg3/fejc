import { Component } from '@angular/core';
import { Platform, NavController } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent {

  public menu = [
    {
      title: 'Agencias',
      url: '/agencias',
      icon: 'business'
    },
    {
      title: 'Inicio',
      url: '/fs-list-product',
      icon: 'home'
    },
    {
      title: 'Clientes',
      url: '/clientes',
      icon: 'people'
    },
    {
      title: 'Proveedores',
      url: '/proveedores',
      icon: 'person'
    },
    {
      title: 'Inventario',
      url: '/articulos',
      icon: 'cube'
    },
    {
      title: 'Mis Facturas',
      url: '/home',
      icon: 'paper'
    },
    {
      title: 'Notas de Crédito',
      url: '/home',
      icon: 'list'
    },
    {
      title: 'Retenciones',
      url: '/home',
      icon: 'list-box'
    }
  ];

  constructor(
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,
    private storage:Storage,
    private router:NavController
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }

  salir(){
    this.storage.remove('empresa').then(()=>{
      this.router.navigateRoot('/login');
    })
  }
}
