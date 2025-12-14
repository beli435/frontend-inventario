import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
})
export class ProductosComponent implements OnInit {
  productos: any[] = [];
  producto = {
    nombre: '',
    cantidad: '',
  };

  editando = false;
  idEditar: number | null = null;

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productosService.getProductos().subscribe((data: any[]) => {
      this.productos = data;
    });
  }

  guardar(): void {
    if (this.editando && this.idEditar !== null) {
      this.productosService.actualizarProducto(this.idEditar, this.producto).subscribe(() => {
        this.reset();
        this.cargarProductos();
      });
    } else {
      this.productosService.crearProducto(this.producto).subscribe(() => {
        this.reset();
        this.cargarProductos();
      });
    }
  }

  editar(p: any): void {
    this.producto = { nombre: p.nombre, cantidad: p.cantidad };
    this.idEditar = p.id;
    this.editando = true;
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar producto?')) {
      this.productosService.eliminarProducto(id).subscribe(() => this.cargarProductos());
    }
  }

  reset(): void {
    this.producto = { nombre: '', cantidad: '' };
    this.editando = false;
    this.idEditar = null;
  }
}
