import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";

import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { FormGroup } from "@angular/forms";

import { count, Observable } from "rxjs";
import { environment } from "src/environments/environment.prod";
import { EdfService } from "src/app/services/services/edf.service";
import { FileService } from "src/app/services/services/file.service";
import { TeamUserService } from "../edf-services/team-user.service";
import { Structure } from "../models/Structure.model";

@Component({
  selector: "app-users-profile",
  templateUrl: "./users-profile.component.html",
  styleUrls: ["./users-profile.component.scss"],
})
export class UsersProfileComponent {
  
  previewUrl: string | ArrayBuffer | null = null;
  isTadexDisabled: boolean = false;
  isCamusatDisabled: boolean = false;
  id: string | undefined;
  // sanction: Sanction;
  // sanctionList: Sanction[] = [];
  // session: Session;
  // sessionList: Session[] = [];
  user: User | undefined;
  notation: any = {
    note: 0,
    commentaire: "",

  };

  stars = [1, 2, 3, 4, 5];
  showQrFullscreen = false;
  showQrFullscreenprofil = false;
  setRating(value: number) {
    this.notation.note = value;
  }
  qrCodeUrl: string | null = null;
   structureList: Structure[] = [];
  displayedPrestaireHistory: any[] = [];
  selectedStructure: string = "";
  stName?: string ;

  activeDetail: { type: string; history: any } | null = null;
  ratingStats: { star: number; count: number; percentage: number }[] = [];

  ready: boolean | undefined;
  details = [
    {
      session: "Sessions",
    },
    {
      sanction: "Sanctions",
    },
    {
      intervention: "Interventions",
    },
  ];
  selectedDetail: any;
  noteError: boolean = false;
  commentError: boolean = false;
  constructor(
    private edfService: EdfService,
    private router: Router,
    private fileService: FileService,
    private teamUserService: TeamUserService,
    private route: ActivatedRoute,
   // private notification: NotificationService,
    private http:HttpClient,
        // private authService: AuthService,
    
  ) {}
  serverURL = "http://127.0.0.1:3013/";
 //prod
    //serverURL = environment.serverURLEDF;
    userProfile: UserProfileResponse = {
      user: { id: '1' },
      providerHistories: []
    };  userProfileim = { providerHistories: [], user: { id: "1"} };
  detailleIfo: any;
  userInfo: any;
  notations: any;
  scrollPosition = 0;
showStickyHeader = false;
  uniqueStructure: any = null;
  //dtOptions: DataTables.Settings = {};
  urlProfile:any;
  currentUser:any;
  userProfilePictureUrl: string = '';
  showFullText = false;
  showNotations = false;

 
  
  experienceText = `Technicien fibre optique passionné et rigoureux, je suis spécialisé dans le déploiement, 
  le raccordement et la maintenance des réseaux très haut débit. Fort d'une expérience de plusieurs années 
  sur le terrain, j'interviens aussi bien sur les infrastructures FTTH (Fiber to the Home) que sur les réseaux d'entreprise. 
  Mon expertise couvre l'installation de boîtiers optiques, le soudage de fibre, les mesures réflectométriques, 
  ainsi que le diagnostic et la résolution de pannes. J’attache une grande importance à la qualité du service, 
  au respect des normes de sécurité et à la satisfaction client.`;
  isNotationModalOpen = false;

openNotationModal() {
  this.isNotationModalOpen = true;
}
  ngOnInit(): void {
    this.currentUser = this.edfService.getCurrentUser();
console.log("SARR SARR:::",this.currentUser.nom)
    this.id = this.route.snapshot.params['id'];
    if (this.id) {

      this.loadQrCode(this.id);
      this.getUserProfile(this.id);

      this.teamUserService.getUserProfile(this.id).subscribe(
        (data: UserProfileResponse) => {
          this.userProfile = data;


        this.notations = data.user.notations ? data.user.notations : [];
          this.setDisplayedPrestaireHistory(data.providerHistories[0]?.structure);
          this.setDefaultDetail(this.displayedPrestaireHistory);
          this.stName = this.userProfile.providerHistories[0]?.structure?.name;
        this.setStructuresList(data.providerHistories);
        this.calculateRatingStats();

        },
        (error: HttpErrorResponse) => {
          console.log(error);
        }
      );
      
    } else {
      console.warn('Aucun ID trouvé dans les paramètres de route.');
    }

  }
  
  toggleNotations() {
    this.showNotations = !this.showNotations;
  }
  setStructuresList(providerHistories: any[]) {
    this.structureList = providerHistories
      .map((history) => history.structure)
      .filter(
        (structure, index, self) =>
          index === self.findIndex((s) => s.id === structure.id)
      );
  }

  setDisplayedPrestaireHistory(structure: any) {
    // Si la structure est déjà sélectionnée, la désélectionner
    if (this.selectedStructure === structure.name) {
      this.selectedStructure = ""; // Ferme la structure
    } else {
      // Sinon, sélectionner la structure actuelle et afficher son historique
      this.selectedStructure = structure.name;
      this.displayedPrestaireHistory =
      this.userProfile.providerHistories.filter(
        (history) => history.structure?.name == structure.name
      );
      this.setDefaultDetail(this.displayedPrestaireHistory);
    }
  }

  setDefaultDetail(displayedPrestaireHistory: any) {
    if (displayedPrestaireHistory.length > 0) {
      const history = displayedPrestaireHistory[0];
      if (history.sanctions) {
        this.setDetail(history.sanctions, "sanction", history);
      } else if (history.sessionParticipants) {
        this.setDetail(history.sessionParticipants, "session", history);
      } else if (history.interventions) {
        this.setDetail(history.sanctions, "intervention", history);
      }
    }
  }

  setDetail(detail: any, type: string, history = null) {
    this.selectedDetail = { detail: detail, type: type };
    this.activeDetail = { type: type, history: history };
  }

  hasUserActivities(displayedPrestaireHistory: any) {
    const history = displayedPrestaireHistory[0];
    return history?.sanctions ||
      history?.sessionParticipants ||
      history?.interventions
      ? true
      : false;
  }

  // setUserModules(allModules: Module[]) {
  //   let modules = "";
  //   if (allModules != undefined) {
  //     allModules.forEach((m: any, index: number) => {
  //       modules += allModules.length - 1 > index ? `${m.name}, ` : `${m.name}`;
  //     });
  //   }
  //   return modules;
  // }

  onCompanyClick(company: string) {
    if (company === "Tadex") {
      this.isTadexDisabled = !this.isTadexDisabled; // Bascule l'état de Tadex
      this.isCamusatDisabled = !this.isTadexDisabled; // Si Tadex est actif, désactiver Camusat
    } else if (company === "Camusat") {
      this.isCamusatDisabled = !this.isCamusatDisabled; // Bascule l'état de Camusat
      this.isTadexDisabled = !this.isCamusatDisabled; // Si Camusat est actif, désactiver Tadex
    }
  }

  // extractUniqueStructure(): void {
  //   const firstHistory = this.userProfile.find(
  //     (history) => history.user != null
  //   );
  //   if (firstHistory) {
  //     this.uniqueStructure = firstHistory.structure;
  //   }
  // }

  setRatinge(note: number) {
    this.notation.note = note;
    this.noteError = false; // Réinitialiser l'erreur quand une note est sélectionnée
  }

  save() {
    // Vérification des champs obligatoires
    this.noteError = !this.notation.note || this.notation.note < 1;
    this.commentError =
      !this.notation.commentaire || this.notation.commentaire.trim() === "";

    // Si une erreur existe, on stoppe l'enregistrement
    if (this.noteError || this.commentError) {
    
      return;
    }

    // Enregistrement si tout est OK
    const sigDate = new Date();
    this.notation.userId = this.id;
    this.notation.actionDate = sigDate;
    this.notation.auteurCommentaire=this.currentUser.prenom
this.teamUserService.saveNote(this.notation).subscribe({
  next: () => {
    location.reload(); // recharge la page entière

  },
  error: (error: HttpErrorResponse) => {
    console.error('Erreur lors de l\'enregistrement de la note :', error);

    // Optionnel : Tu peux afficher une erreur dans la console ou gérer une logique personnalisée ici
    if (error.status === 400 && error.error?.error?.message) {
      console.error('Message d\'erreur :', error.error.error.message);
    } else if (error.status === 422) {
      console.error('Données non valides.');
    } else {
      console.error('Une erreur s\'est produite.');
    }
  }
});

  }

  reloadRoute() {
    let currentUrl = this.router.url;
    console.log(currentUrl);

    this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
  getStars(note: number): string[] {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(i < note ? "star" : "star-outline"); // Étoiles pleines et vides
    }
    return stars;
  }

  loadQrCode(technicienId: string) {
    this.edfService.downloadQrCode(technicienId).subscribe(
      (response: Blob) => {
        this.qrCodeUrl = URL.createObjectURL(response); // Générer l'URL de l'image
      },
      (error) => {
        console.error('Erreur lors du téléchargement du QR Code :', error);
        // this.notification.showNotification(
        //   'top',
        //   'right',
        //   'danger',
        //   'EDF',
        //   "Impossible de charger le QR Code. Vérifiez votre connexion ou vos permissions."
        // );
      }
    );
  }
  
  selectedFile: File | null = null;

  onFileSelected(event: any) {
    if (event.target.files && event.target.files[0]) {
      this.selectedFile = event.target.files[0];

      // Affichage de l'aperçu
      const reader = new FileReader();
      reader.onload = (e) => this.previewUrl = reader.result;
      // reader.readAsDataURL(this.selectedFile);
    }
  }
  
  
 

//recuperation du photo de profile
  getUserProfile(userId: string) { 
    this.edfService.get(`users/${userId}`)
      .subscribe((user: { providerHistories: never[]; user: { id: string; }; }) => {
        this.userProfileim = user;
        this.userProfilePictureUrl = `${this.serverURL}users/${userId}/profile-picture`;
        // Vérification si l'image existe réellement
         this.checkImageExists(this.userProfilePictureUrl);
      });
}

checkImageExists(imageUrl: string) {
  fetch(imageUrl, {
    method: 'GET',
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.blob();
    })
    .then(blob => {
      this.userProfilePictureUrl = URL.createObjectURL(blob);
    })
    .catch(() => {
      this.setDefaultProfilePicture();
    });
}





setDefaultProfilePicture() {
    this.userProfilePictureUrl = 'https://img.freepik.com/vecteurs-libre/cercle-bleu-utilisateur-blanc_78370-4707.jpg?t=st=1742982744~exp=1742986344~hmac=828a3b49f8ad1aff34a3cf5f8c9b338c1490ce4c0ee72450edf3692ab888f25b&w=900';
}

  
  // 🚀 Envoi du fichier
  // uploadProfilePicture() {
  //   if (!this.selectedFile) {
  //     this.notification.showNotification("top", "right", "success", "Image", "Veuillez sélectionner une image.");
  //     return;
  //   }

  //   const userId = this.id; // Remplace avec l'ID réel
    
  //   this.teamUserService.uploadProfilePicture(userId, this.selectedFile)
  //     .subscribe(response => {
  //       this.notification.showNotification(
  //         "top",
  //         "right",
  //         "success",
  //         "Image",
  //         "Opération Réussie"
  //       );
  //       this.reloadRoute();
       
  //     }, error => {
  //       console.error('Erreur lors de l\'upload de l\'image', error);
  //       alert('Échec de l\'upload.');
  //     });
  // }

  calculateRatingStats() {
    const totalRatings = this.notations.length;
    const ratingCount = [0, 0, 0, 0, 0]; // Pour notes 1★ à 5★
  
    // Compter les notes
    this.notations.forEach((notation: { note: number }) => {
      if (notation.note >= 1 && notation.note <= 5) {
        ratingCount[notation.note - 1]++;
      }
    });
  
    // Calculer les stats avec pourcentage par rapport AU TOTAL
    this.ratingStats = ratingCount.map((count, index) => ({
      star: index + 1, // Affiche 1★ à 5★
      count,
      percentage: totalRatings > 0 ? (count / totalRatings) * 100 : 0,
    })).reverse();
  }
  
  

  //changer la couleur en fonction de la sanction 
  getSanctionTypeColor(type: string): string {
    switch (type.toLowerCase()) {
      case 'suspension': return 'bg-orange'; // Suspension → Orange
      case 'blacklistage': return 'bg-red'; // Blacklistage → Rouge
      case 'reintegration': return 'bg-green'; // Réintégration → Vert
      default: return 'bg-gray'; // Couleur par défaut (gris)
    }
  }

  toggleShowText() {
    this.showFullText = !this.showFullText;
  } 
  scrollToNotation() {
    const notationSection = document.getElementById('notation-section');
    if (notationSection) {
      notationSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
  

  //note moyene
  // getNoteMoyene(note: number): string[] {
  //   const fullStars = Math.floor(note); // arrondit à l'entier inférieur
  //   const starsArray = [];
  
  //   for (let i = 0; i < 5; i++) {
  //     starsArray.push(i < fullStars ? 'star' : 'star-outline');
  //   }
  
  //   return starsArray;
  // }
  getNoteMoyenne(): number {
    if (!this.notations || this.notations.length === 0) return 0;
  
    const total = this.notations.reduce((sum:any, item:any) => sum + item.note, 0);
    return parseFloat((total / this.notations.length).toFixed(1)); // moyenne arrondie à 1 chiffre après virgule
  }
}

interface User {
  id: string;
  nom?: string;
  prenom?: string;
  email?: string;
  isSanctioned?: boolean;
  notations?: any[];
  profilePictureId?: string;
  structureId?: string;
}

interface ProviderHistory {
  id: string;
  structureId: string;
  startDate: string;
  close: boolean;
  userId: string;
  structure?: {
    name?: string;
  };
}

interface UserProfileResponse {
  user: User;
  providerHistories: ProviderHistory[];
}


