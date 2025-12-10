import { Component, OnDestroy, OnInit } from '@angular/core';
interface Hero {
  title: string;
  subtitle: string;
  imageUrl: string;
}

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  searchCategory = '';
  searchLocation = '';
  
  onSearch(): void {
    console.log('Search:', { category: this.searchCategory, location: this.searchLocation });
  }
}