import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { Category } from '../../../model/category';
import { UserDto } from 'src/app/core/models/user.model';
import { UserService } from 'src/app/core/services/user/user.service';
import { CATEGORIES } from '../../../model/categories';

@Component({
  selector: 'app-questions-frequentes',
  templateUrl: './questions-frequentes.component.html',
  styleUrls: ['./questions-frequentes.component.scss']
})
export class QuestionsFrequentesComponent implements OnInit {

  user$!: Observable<UserDto | null>;
  faqForm!: FormGroup;

  selectedCategory!: Category;
  services:string [] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    // Form de base
    this.faqForm = this.fb.group({
      minPrice: [''],
      maxPrice: ['']
    });

    // Observable user
    this.user$ = this.userService.userDto$;

    this.user$.subscribe(user => {
      if (!user?.prestataireProfile?.category) {
        return;
      }

      const categoryId = user.prestataireProfile.category.toLowerCase();

      // Trouver la catégorie
      const category = CATEGORIES.find(
        c => c.id === categoryId || c.label.toLowerCase() === categoryId
      );

      if (!category) {
        return;
      }

      this.selectedCategory = category;

      // Charger les services
      this.services = category.services;

      // Ajouter dynamiquement les questions au formulaire
      this.initQuestionsForm();
    });
  }

  // ===============================
  // Initialisation dynamique des questions
  // ===============================
  private initQuestionsForm(): void {
    if (!this.selectedCategory?.questions) return;

    this.selectedCategory.questions.forEach(question => {
      if (!this.faqForm.contains(question.id)) {
        this.faqForm.addControl(
          question.id,
          new FormControl(question.type === 'yesno' ? false : '')
        );
      }
    });
  }

 

  // ===============================
  // Submit
  // ===============================
  onSubmit(): void {
    const formData = {
      ...this.faqForm.value,
   
    };

    console.log('FAQ Form Data:', formData);

    // TODO : envoyer vers le backend
  }
}
