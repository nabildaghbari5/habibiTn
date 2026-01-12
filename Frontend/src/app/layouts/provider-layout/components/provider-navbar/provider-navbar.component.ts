import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-provider-navbar',
  templateUrl: './provider-navbar.component.html',
  styleUrls: ['./provider-navbar.component.scss']
})
export class ProviderNavbarComponent {
  @Input() progressPercentage: number = 30; // From parent or service
}
