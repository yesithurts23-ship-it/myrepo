import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CuratorRoutingModule } from './curator-routing.module';
import { CuratorComponent } from './curator.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [CuratorComponent],
  imports: [
    CommonModule,
    CuratorRoutingModule,
    SharedModule
  ]
})
export class CuratorModule {}
