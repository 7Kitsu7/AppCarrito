import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonButton, 
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonText,
  IonButtons,
  IonMenuButton,
  IonNote
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trash, add, cartOutline, arrowBack, card, remove } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

import { ItemCarrito } from './../models/item-carrito';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonText,
    IonButtons,
    IonMenuButton,
    IonNote
  ]
})
export class CarritoPage implements OnInit {
  carrito: ItemCarrito[] = [];

  constructor() {
    addIcons({ trash, add, cartOutline, arrowBack, card, remove });
  }

  // ... el resto del código se mantiene igual
  ngOnInit() {
    this.mostrarCarrito();
  }

  ionViewWillEnter() {
    this.mostrarCarrito();
  }

  mostrarCarrito() {
    const carritoStorage = localStorage.getItem('carrito');
    if (carritoStorage) {
      this.carrito = JSON.parse(carritoStorage);
    }
  }

  eliminarProductoCarrito(index: number) {
    this.carrito.splice(index, 1);
    this.guardarCarrito();
  }

  vaciarCarrito() {
    this.carrito = [];
    localStorage.removeItem('carrito');
  }

  guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(this.carrito));
  }

  calcularSubtotal(item: ItemCarrito): number {
    return item.precio * item.cantidad;
  }

  totalCarrito(): number {
    return this.carrito.reduce((total, item) => total + this.calcularSubtotal(item), 0);
  }

  totalItems(): number {
    return this.carrito.reduce((total, item) => total + item.cantidad, 0);
  }

  aumentarCantidad(item: ItemCarrito) {
    item.cantidad += 1;
    this.guardarCarrito();
  }

  disminuirCantidad(item: ItemCarrito) {
    if (item.cantidad > 1) {
      item.cantidad -= 1;
      this.guardarCarrito();
    } else {
      const index = this.carrito.findIndex(p => p.idproducto === item.idproducto);
      if (index !== -1) {
        this.eliminarProductoCarrito(index);
      }
    }
  }
}