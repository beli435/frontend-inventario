import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReparacionesService } from '../../services/reparaciones.service';

@Component({
  selector: 'app-reparaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reparaciones.component.html',
})
export class ReparacionesComponent {
  reparaciones: any[] = [];

  reparacion: any = {
    id: 0,
    nombre: '',
    marca: '',
    tiempo: '',
  };

  editando = false;

  constructor(private reparacionesService: ReparacionesService) {
    this.listar();
  }

  listar() {
    this.reparacionesService.getAll().subscribe((data) => {
      this.reparaciones = data;
    });
  }

  guardar() {
    if (this.editando) {
      this.reparacionesService.update(this.reparacion.id, this.reparacion).subscribe(() => {
        this.listar();
        this.reset();
      });
    } else {
      this.reparacionesService.create(this.reparacion).subscribe(() => {
        this.listar();
        this.reset();
      });
    }
  }

  editar(r: any) {
    this.reparacion = { ...r };
    this.editando = true;
  }

  eliminar(id: number) {
    this.reparacionesService.delete(id).subscribe(() => {
      this.listar();
    });
  }

  reset() {
    this.reparacion = { id: 0, nombre: '', marca: '', tiempo: '' };
    this.editando = false;
  }
}
