import { Routes } from '@angular/router';

//Componentes
import { ListarMascotaComponent } from './components/listar-mascota/listar-mascota.component';
import { AgregarEditarMascotaComponent } from './components/agregar-editar-mascota/agregar-editar-mascota.component';
import { VerMascotaComponent } from './components/ver-mascota/ver-mascota.component';

export const routes: Routes = [
    { path: '', redirectTo: 'listar-mascota', pathMatch: 'full'},
    { path: 'listar-mascota', component: ListarMascotaComponent},
    { path: 'agregar-mascota', component: AgregarEditarMascotaComponent},
    { path: 'ver-mascota/:id', component: VerMascotaComponent},
    { path: 'editar-mascota/:id', component: AgregarEditarMascotaComponent},
    { path: '**', redirectTo: 'listar-mascota', pathMatch: 'full'},
];
