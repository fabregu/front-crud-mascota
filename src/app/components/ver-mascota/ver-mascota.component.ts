import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { RouterLink } from "@angular/router";

import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';

@Component({
  selector: 'app-ver-mascota',
  standalone: true,
  imports: [
    MatCardModule, 
    RouterLink, 
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './ver-mascota.component.html',
  styleUrl: './ver-mascota.component.css'
})
export class VerMascotaComponent {

}
