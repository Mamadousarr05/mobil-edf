import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EdfViewsComponent } from './edf-views/edf-views.component';
import { QrScannerComponent } from './qr-scanner/qr-scanner.component';
import { UsersProfileComponent } from './users-profile/users-profile.component';



export const edfRoutes: Routes = [
  {
    path: '',
    children: [
        {
              path: 'dashboard',
              component: EdfViewsComponent
            },
            {
              path: "qr-scanner",
              component: QrScannerComponent,
            },
            {
              path: "users/profile/:id",
              component: UsersProfileComponent,
            },
    ]
  }
];


