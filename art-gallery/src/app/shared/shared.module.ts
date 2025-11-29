import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Import shared components
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FooterComponent } from '../components/footer/footer.component';
import { ArtworkCardComponent } from '../components/artwork-card/artwork-card.component';
import { RoleCardComponent } from '../components/role-card/role-card.component';

@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    ArtworkCardComponent,
    RoleCardComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    NavbarComponent,
    FooterComponent,
    ArtworkCardComponent,
    RoleCardComponent
  ]
})
export class SharedModule {}
