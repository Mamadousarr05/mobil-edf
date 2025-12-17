import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BarcodeFormat } from '@zxing/library'; // ← ✅ importer ça

@Component({
  selector: 'app-qr-scanner',
  templateUrl: './qr-scanner.component.html',
  styleUrls: ['./qr-scanner.component.scss'],
})
export class QrScannerComponent {
  constructor(private router: Router) {}

  qrResultString: string | null = null;

  // ✅ Définir les formats autorisés comme `BarcodeFormat.QR_CODE`
  allowedFormats = [BarcodeFormat.QR_CODE];

  onCodeResult(resultString: string) {
    this.qrResultString = resultString;
    console.log('QR Code détecté:', resultString);

    // Rediriger vers une page avec l'identifiant contenu dans le QR code
    this.router.navigate(['edf/users/profile', resultString]);
  }
}
