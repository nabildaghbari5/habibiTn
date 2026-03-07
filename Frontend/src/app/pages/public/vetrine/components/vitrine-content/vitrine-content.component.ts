import { Component, Input } from '@angular/core';
import { FaqProfileResponse } from 'src/app/pages/prestataire/components/Vitrine/model/faq-profile.models';

@Component({
  selector: 'app-vitrine-content',
  templateUrl: './vitrine-content.component.html',
  styleUrls: ['./vitrine-content.component.scss']
})
export class VitrineContentComponent {
@Input() faqProfile!: FaqProfileResponse;
@Input() informationsProfile:any 
}
