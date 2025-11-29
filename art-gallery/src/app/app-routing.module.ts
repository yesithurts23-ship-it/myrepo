import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: 'home', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) }, { path: 'gallery', loadChildren: () => import('./pages/gallery/gallery.module').then(m => m.GalleryModule) }, { path: 'artwork-details', loadChildren: () => import('./pages/artwork-details/artwork-details.module').then(m => m.ArtworkDetailsModule) }, { path: 'virtual-tour', loadChildren: () => import('./pages/virtual-tour/virtual-tour.module').then(m => m.VirtualTourModule) }, { path: 'admin', loadChildren: () => import('./dashboard/admin/admin.module').then(m => m.AdminModule) }, { path: 'artist', loadChildren: () => import('./dashboard/artist/artist.module').then(m => m.ArtistModule) }, { path: 'curator', loadChildren: () => import('./dashboard/curator/curator.module').then(m => m.CuratorModule) }, { path: 'visitor', loadChildren: () => import('./dashboard/visitor/visitor.module').then(m => m.VisitorModule) },
  {
  path: 'login',
  loadChildren: () => import('./pages/login/login.module').then(m => m.LoginModule)
},
  { path: 'login', loadChildren: () => import('./pages/login/login.module').then(m => m.LoginModule) }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
