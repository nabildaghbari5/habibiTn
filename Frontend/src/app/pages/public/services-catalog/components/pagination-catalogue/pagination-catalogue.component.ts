import { Component } from '@angular/core';

@Component({
  selector: 'app-pagination-catalogue',
  templateUrl: './pagination-catalogue.component.html',
  styleUrls: ['./pagination-catalogue.component.scss']
})
export class PaginationCatalogueComponent {
  readonly pages = [1, 2, 3, 4];
  pageActive = 1;

  onSuivant(): void {
    const i = this.pages.indexOf(this.pageActive);
    if (i >= 0 && i < this.pages.length - 1) {
      this.pageActive = this.pages[i + 1];
    }
  }
}
