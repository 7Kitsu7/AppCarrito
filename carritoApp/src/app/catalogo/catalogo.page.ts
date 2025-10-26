import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonList, 
  IonItem, 
  IonThumbnail, 
  IonLabel, 
  IonButton, 
  IonIcon,
  IonSpinner,
  IonButtons,
  IonMenuButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cart, warningOutline } from 'ionicons/icons'; 

import { Producto } from './../models/producto';
import { ItemCarrito } from './../models/item-carrito';
import { ProductoService } from './../services/producto.service';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonButton,
    IonIcon,
    IonSpinner,
    IonButtons,
    IonMenuButton
  ]
})
export class CatalogoPage implements OnInit {
  productos: Producto[] = [];
  carrito: ItemCarrito[] = [];
  isLoading: boolean = true;
  
  private productoService = inject(ProductoService);

  constructor() {
    addIcons({ cart, warningOutline }); 
  }

  ngOnInit() {
    this.cargarProductos();
    this.cargarCarrito();
  }

  cargarProductos() {
    this.productoService.obtenerTodos().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
        this.isLoading = false;
      }
    });
  }

  cargarCarrito() {
    const carritoStorage = localStorage.getItem('carrito');
    if (carritoStorage) {
      this.carrito = JSON.parse(carritoStorage);
    }
    console.log(localStorage.getItem('carrito'));
  }

  agregarAlCarrito(producto: Producto) {
    const itemExistente = this.carrito.find(item => item.idproducto === producto.idproducto);

    if (itemExistente) {
      itemExistente.cantidad += 1;
    } else {
      const nuevoItem: ItemCarrito = {
        idproducto: producto.idproducto,
        descripcion: producto.descripcion,
        precio: producto.precio,
        cantidad: 1
      };
      this.carrito.push(nuevoItem);
    }

    this.guardarCarrito();
  }

  guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(this.carrito));
  }
}