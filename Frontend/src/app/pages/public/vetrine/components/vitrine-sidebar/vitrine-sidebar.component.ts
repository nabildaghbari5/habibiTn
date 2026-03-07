import { Component, Input, OnInit } from '@angular/core';
import { Socials } from '../../models/Socials';
import { Observable } from 'rxjs';
import { UserDto } from 'src/app/core/models/user.model';
import { UserService } from 'src/app/core/services/user/user.service';

@Component({
  selector: 'app-vitrine-sidebar',
  templateUrl: './vitrine-sidebar.component.html',
  styleUrls: ['./vitrine-sidebar.component.scss']
})
export class VitrineSidebarComponent implements OnInit {
  businessName!:any;
  @Input() rating!: number;
  @Input() reviewCount!: number;
  @Input() socials!: Socials;
  @Input() informationsProfile!: any;
  @Input() promotions!: any;
  @Input() localisation!: any;
 
constructor(private userService: UserService,){
}
  stars = [1, 2, 3, 4, 5];


  // Auto-slide interval
  private sliderInterval: any;

  ngOnInit() {
     this.userService.getCurrentUserFromBackend().subscribe({
      next: user => {
        this.businessName=user.prestataireProfile?.businessName;
      },
      error: err => console.warn('Impossible de récupérer le user:', err)
    });
  }

  ngOnDestroy() {
    clearInterval(this.sliderInterval);
  }

 



  getStarClass(index: number): string {
    if (index < Math.floor(this.rating)) return 'star full';
    if (index < this.rating) return 'star half';
    return 'star empty';
  }

}
