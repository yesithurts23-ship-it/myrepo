import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArtworkDetailsRoutingModule } from './artwork-details-routing.module';
import { ArtworkDetailsComponent } from './artwork-details.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [ArtworkDetailsComponent],
  imports: [
    CommonModule,
    ArtworkDetailsRoutingModule,
    SharedModule
  ]
})
export class ArtworkDetailsModule {}
