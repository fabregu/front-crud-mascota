import { AfterViewInit, Component, ViewChild } from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Mascota } from '../../interfaces/mascota';
import { MatPaginator } from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';

import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import { RouterLink } from "@angular/router";
import { MatSnackBar } from '@angular/material/snack-bar';
import { SpinnerComponent } from "../../shared/spinner/spinner.component";
import { NgIf } from "@angular/common"; 
import { MascotaService } from '../../services/mascota.service';

const listaMascotas: Mascota[] = [
  {nombre: 'Ciro', edad: 3, raza: 'Golden Retriever', color: 'Dorado', peso: 17},
  {nombre: 'Firulais', edad: 5, raza: 'Chihuahua', color: 'Negro', peso: 10},
];

@Component({
  selector: 'app-listar-mascota',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginator,
    MatSortModule,
    MatFormField,
    MatLabel,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatButtonModule,
    RouterLink,
    SpinnerComponent,
    NgIf
],
  templateUrl: './listar-mascota.component.html',
  styleUrl: './listar-mascota.component.css'
})
export class ListarMascotaComponent implements AfterViewInit {
  displayedColumns: string[] = ['nombre', 'edad', 'raza', 'color', 'peso', 'acciones'];
  dataSource = new MatTableDataSource<Mascota>(listaMascotas);
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private _snackBar: MatSnackBar, private _mascotaService: MascotaService) {}

  ngOnInit() {
    this.getmascotas();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.paginator._intl.itemsPerPageLabel = 'Items por página';
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getmascotas() {
    this._mascotaService.getMascotas().subscribe(data => {
      console.log(data)
    });
  }

  eliminar() {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this._snackBar.open('Mascota eliminada', '' , {
        duration: 3000,
        horizontalPosition: 'right'
      });
    }, 3000);
  }
}