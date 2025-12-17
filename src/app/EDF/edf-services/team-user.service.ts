import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { EdfService } from 'src/app/services/services/edf.service';
import { Intervention } from '../models/Intervention.model';

@Injectable({
  providedIn: 'root'
})
export class TeamUserService {
  constructor(private edfService: EdfService, private router: Router,    private http: HttpClient
  ) {}
  getUsers(filter: string = "") {
    if (filter) {
      return this.edfService.get(`users?filter=${filter}`);
    } else {
      return this.edfService.get("users");
    }
  }

  getPrestaireUsers(responsablePrestataireId: string, filter: string = "") {
    if (filter) {
      return this.edfService.get(
        `users/prestaires/${responsablePrestataireId}?filter=${filter}`
      );
    } else {
      return this.edfService.get(
        `users/prestaires/${responsablePrestataireId}`
      );
    }
  }

  getPrestaireUsersForSession(
    responsablePrestataireId: string,
    sessionId: string,
    filter: string = ""
  ) {
    if (filter) {
      return this.edfService.get(
        `users/prestaires/${responsablePrestataireId}/sessionId/${sessionId}?filter=${filter}`
      );
    } else {
      return this.edfService.get(
        `users/prestaires/${responsablePrestataireId}/sessionId/${sessionId}`
      );
    }
  }

  getResponsablePrestataires() {
    return this.edfService.get("users/responsable-prestaire");
  }
 

 

 
  


  reloadRoute() {
    let currentUrl = `${this.router.url}`;
    this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  getUserProfile(userId: string) {
    return this.edfService.get(`users/${userId}/profile`);
  }

  saveNote(intervention: Intervention) {
    return this.edfService.post(`notations`, intervention);
  }

 

  // uploadProfilePicture(userId: string, file: File): Observable<any> {
  //   const formData = new FormData();
  //   formData.append('files', file); // Ajout du fichier
  
  //   const headers = new HttpHeaders(); // Pas besoin de définir Content-Type ici, Angular le fait
  
  //   return this.edfService.post(
  //     `users/${userId}/profile-picture`, 
  //     formData,
  //     { headers } // Envoi des headers
  //   );
  // }
  
}
