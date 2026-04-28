import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-fil-ariane',
  templateUrl: './fil-ariane.component.html',
  styleUrls: ['./fil-ariane.component.scss']
})
export class FilArianeComponent {
  @Input() categorieCourante = 'Coiffeur mariage';
}
