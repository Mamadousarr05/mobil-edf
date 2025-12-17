import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { edfRoutes } from './edf-router.module';
import { EdfViewsComponent } from './edf-views/edf-views.component';
import { QrScannerComponent } from './qr-scanner/qr-scanner.component';
import { ZXingScannerModule } from "@zxing/ngx-scanner";
import { UsersProfileComponent } from './users-profile/users-profile.component';



@NgModule({
  declarations: [EdfViewsComponent,QrScannerComponent,UsersProfileComponent],

  imports: [
    CommonModule,
FormsModule,
ReactiveFormsModule,
    IonicModule,
     RouterModule.forChild(edfRoutes) ,
         ZXingScannerModule,

     
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class EdfModule { }
