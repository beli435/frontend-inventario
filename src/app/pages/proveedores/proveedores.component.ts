import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.css'],
})
export class ProveedoresComponent {
  proveedores: any[] = [];

  proveedor: any = {
    id: 0,
    nombre: '',
    marca: '',
    cantidad: 0,
  };

  editando = false;

  constructor(private proveedorService: ProveedorService) {
    this.listar();
  }

  listar() {
    this.proveedorService.getAll().subscribe((data) => {
      this.proveedores = data;
    });
  }

  guardar() {
    if (this.editando) {
      this.proveedorService.update(this.proveedor.id, this.proveedor).subscribe(() => {
        this.listar();
        this.reset();
      });
    } else {
      this.proveedorService.create(this.proveedor).subscribe(() => {
        this.listar();
        this.reset();
      });
    }
  }

  editar(p: any) {
    this.proveedor = { ...p };
    this.editando = true;
  }

  eliminar(id: number) {
    this.proveedorService.delete(id).subscribe(() => {
      this.listar();
    });
  }

  reset() {
    this.proveedor = {
      id: 0,
      nombre: '',
      marca: '',
      cantidad: 0,
    };
    this.editando = false;
  }
}
