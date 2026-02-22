import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-vitrine-content',
  templateUrl: './vitrine-content.component.html',
  styleUrls: ['./vitrine-content.component.scss']
})
export class VitrineContentComponent {
@Input() services!: string[];
}
