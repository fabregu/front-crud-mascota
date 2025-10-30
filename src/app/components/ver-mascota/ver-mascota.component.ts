import { Component, OnInit } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { ActivatedRoute, RouterLink } from "@angular/router";

import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../interfaces/mascota';
import { NgIf } from "@angular/common";
import { SpinnerComponent } from "../../shared/spinner/spinner.component";

@Component({
  selector: 'app-ver-mascota',
  standalone: true,
  imports: [
    MatCardModule,
    RouterLink,
    MatButtonModule,
    MatSnackBarModule,
    NgIf,
    SpinnerComponent
],
  templateUrl: './ver-mascota.component.html',
  styleUrl: './ver-mascota.component.css'
})
export class VerMascotaComponent implements OnInit {
  id: number;
  mascota!: Mascota;
  loading: boolean = false;
  constructor(private _mascotaService: MascotaService, private aRoute: ActivatedRoute) {
    this.id = +this.aRoute.snapshot.paramMap.get('id')!;
  }

  ngOnInit() {
    this.getMascotaById();
  }

  getMascotaById() {
    this.loading = true;
    this._mascotaService.getMascotaById(this.id).subscribe( data => {
      this.mascota = data;
      this.loading = false;
    });
  }
}
