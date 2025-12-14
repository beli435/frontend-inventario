import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria.service';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
})
export class CategoriasComponent {
  categorias: any[] = [];

  categoria: any = {
    id: 0,
    nombre: '',
  };

  editando = false;

  constructor(private categoriaService: CategoriaService) {
    this.listar();
  }

  listar() {
    this.categoriaService.getAll().subscribe((res) => {
      this.categorias = res;
    });
  }

  guardar() {
    if (this.editando) {
      this.categoriaService.update(this.categoria.id, this.categoria).subscribe(() => {
        this.listar();
        this.reset();
      });
    } else {
      this.categoriaService.create(this.categoria).subscribe(() => {
        this.listar();
        this.reset();
      });
    }
  }

  editar(c: any) {
    this.categoria = { ...c };
    this.editando = true;
  }

  eliminar(id: number) {
    this.categoriaService.delete(id).subscribe(() => this.listar());
  }

  reset() {
    this.categoria = { id: 0, nombre: '' };
    this.editando = false;
  }
}
