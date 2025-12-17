import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { CookieService } from "ngx-cookie-service";
import { environment } from "src/environments/environment.prod";
import { Intervention } from "src/app/EDF/models/Intervention.model";
import { AuthenticationService } from "../_auth/authentication.services";

@Injectable({
  providedIn: "root",
})
export class EdfService {
  //prod
    // serverURL = environment.serverURLEDF;
  // serverURL = "https://apis.jambars.orange-sonatel.com/edf/";
  // dev
  //serverURL = "https://devs.jambars.orange-sonatel.com/edf/";

  //local
    serverURL = "http://127.0.0.1:3013/";


  currentUser: any;
  sectionViews: any;
  constructor(
    private httpClient: HttpClient,
    private cookieService: CookieService,
    private http: HttpClient,
    private authService: AuthenticationService,
  ) {}

  download(file:any) {
    window.open(this.serverURL + "files/" + file);
  }

  downloadQrCode(userId: string): Observable<Blob> {
    const url = `${this.serverURL}users/${userId}/qrcode`;
    return this.http.get(url, { responseType: 'blob' });
  }
  downloadError(data :any): any {
    const url = this.serverURL + "download/error";
    return this.httpClient.post<any>(encodeURI(url), data);
  }

  post(url :any, data :any,options?: any): any {
    url = this.serverURL + url;
    return this.httpClient.post<any>(encodeURI(url), data);
  }

  get(url :any, options?: any): any {
    url = this.serverURL + url;
    return this.httpClient.get<any>(encodeURI(url));
  }

  put(url :any, id :any, data :any): any {
    url = this.serverURL + url + "/" + id + "/";
    return this.httpClient.put<any>(encodeURI(url), data);
  }

  patch(url :any, id :any, data :any): any {
    url = this.serverURL + url + "/" + id + "/";
    return this.httpClient.patch<any>(encodeURI(url), data);
  }
  delete(url :any, id:any): any {
    url = this.serverURL + url + "/" + id;
    return this.httpClient.delete<any>(encodeURI(url), id);
  }

  postFile(type :any, file :any) {
    return this.post("files/" + type, file);
  }
  pathFile() {
    const url = this.serverURL + "files/";
    return url;
  }

  envoiMail(mailUrl :any, mailData: any) {
    return this.post(mailUrl, mailData);
  }
  

  getCurrentUser() {
    const user: any = this.authService.getCurrentAccount();
    if (user == null) {
      return null;
    } else {
      const accountRoles = this.authService.getAccountRoles();
      if (accountRoles.length != 0) {
        user.jambarRoles = accountRoles;
        const accessToken = this.authService.getToken();
        if (accessToken && accessToken.length > 0) {
          user.accessToken = accessToken;
        } else {
          return null;
        }
        const accountSectionsString = this.cookieService.get("accountSections");
        const accountSections = JSON.parse(accountSectionsString || "[]");
        user.accountSections = accountSections;
        return user;
      } else {
        return null;
      }
    }
  }

  // getSectionViews(roles: string[]) {
  //   let sectionViews = new SectionView(
  //     false,
  //     false,
  //     false,
  //     false,
  //     false,
  //     false
  //   );

  //   if (roles.includes("EDF_ADMIN")) {
  //     sectionViews.edfAdmin = true;
  //   }

  //   if (roles.includes("EDF_RESPONSABLE_PRESTATAIRE")) {
  //     sectionViews.edfResponsablePrestataire = true;
  //   }
  //   if (roles.includes("EDF_FORAMATEUR")) {
  //     sectionViews.edfFormateur = true;
  //   }

  //   if (roles.includes("EDF_CONTROLLEUR")) {
  //     sectionViews.edfControlleur = true;
  //   }

  //   if (roles.includes("EDF_BASE")) {
  //     sectionViews.edfBase = true;
  //   }
  //   if (roles.includes("ROLE_ADMIN")) {
  //     sectionViews.jambarAdmin = true;
  //   }

  //   return sectionViews;
  // }

  // getRolesUserConnect() {
  //   this.currentUser = this.getCurrentUser();
  //   if (this.currentUser && this.currentUser.jambarRoles) {
  //     this.sectionViews = this.getSectionViews(this.currentUser.jambarRoles);
  //   }
  // }
  downloadExcel(url: string): Observable<Blob> {
    return this.httpClient.get(encodeURI(this.serverURL + url), {
      responseType: "blob",
    });
  }

  postMail(url: string, data: FormData): any {
    url = this.serverURL + url;
    return this.httpClient.post<any>(encodeURI(url), data);
  }

 
  getProfilePicture(userId: string): Observable<any> {
    return this.httpClient.get<any>(`${this.serverURL}/users/${userId}/profile-picture`);
  }
}
