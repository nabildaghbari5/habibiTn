import { Component } from '@angular/core';

interface IdeaCard {
  id: number;
  title: string;
  imageUrl: string;
}

@Component({
  selector: 'app-ideas-tips',
  templateUrl: './ideas-tips.component.html',
  styleUrls: ['./ideas-tips.component.scss']
})
export class IdeasTipsComponent {

  ideaCards: IdeaCard[] = [
    {
      id: 1,
      title: 'La Vie de Couple',
         imageUrl: 'assets/images/member.png',
    },
    {
      id: 2,
      title: 'Tendance 2026',
         imageUrl: 'assets/images/member.png',
    },
    {
      id: 3,
      title: 'Budget du Mariage',
         imageUrl: 'assets/images/member.png',
    },
    {
      id: 4,
      title: 'Familles & Amis',
         imageUrl: 'assets/images/member.png',
    },
    {
      id: 5,
      title: 'Mariage à destination',
         imageUrl: 'assets/images/member.png',
    },
    {
      id: 6,
      title: 'Coiffure & Maquillage',
         imageUrl: 'assets/images/member.png',
    }
  ];

}
