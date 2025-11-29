import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VirtualTourRoutingModule } from './virtual-tour-routing.module';
import { VirtualTourComponent } from './virtual-tour.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [VirtualTourComponent],
  imports: [
    CommonModule,
    VirtualTourRoutingModule,
    SharedModule
  ]
})
export class VirtualTourModule {}
