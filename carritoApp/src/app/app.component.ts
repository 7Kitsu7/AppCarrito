import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // ← Solo RouterLink
import { 
  IonApp, 
  IonSplitPane, 
  IonMenu, 
  IonContent, 
  IonList, 
  IonListHeader, 
  IonNote, 
  IonMenuToggle, 
  IonItem, 
  IonIcon, 
  IonLabel, 
  IonRouterOutlet 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { list, cart, mail, archive, trash, warning, bookmark } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink, // ← Solo RouterLink, NO RouterOutlet
    IonApp, 
    IonSplitPane, 
    IonMenu, 
    IonContent, 
    IonList, 
    IonListHeader, 
    IonNote, 
    IonMenuToggle, 
    IonItem, 
    IonIcon, 
    IonLabel, 
    IonRouterOutlet
  ]
})
export class AppComponent {
  public appPages = [
    { title: 'Catálogo', url: '/catalogo', icon: 'list' },
    { title: 'Carrito', url: '/carrito', icon: 'cart' }
  ];

  constructor() {
    addIcons({ list, cart, mail, archive, trash, warning, bookmark });
  }
} 