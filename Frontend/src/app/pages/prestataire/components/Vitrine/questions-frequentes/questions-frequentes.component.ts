import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { Subject, forkJoin, of } from 'rxjs';
import { takeUntil, finalize, catchError } from 'rxjs/operators';

import {
  CategoryDefinition,
  FaqProfileResponse,
  FaqProfileRequest,
  AnswerPayload,
  ServiceItem,
  QuestionDefinition
} from '../model/faq-profile.models';
import { FaqProfileService } from '../../../services/faq-profile.service';

@Component({
  selector: 'app-questions-frequentes',
  templateUrl: './questions-frequentes.component.html',
  styleUrls: ['./questions-frequentes.component.scss']
})
export class QuestionsFrequentesComponent implements OnInit, OnDestroy {

  // ---------------------------------------------------------------------------
  // Données venant du backend — remplacent CATEGORIES et selectedCategory
  // ---------------------------------------------------------------------------
  categoryDefinition: CategoryDefinition | null = null;

  // Accesseurs nommés comme l'ancien code pour que le template change le moins possible
  get availableServices(): ServiceItem[] {
    return this.categoryDefinition?.availableServices ?? [];
  }

  get questions(): QuestionDefinition[] {
    return this.categoryDefinition?.questions ?? [];
  }

  // IDs des services cochés — Set<number> car les services ont maintenant un id
  selectedServiceIds: Set<number> = new Set();

  // ---------------------------------------------------------------------------
  // Formulaire
  // ---------------------------------------------------------------------------
  faqForm!: FormGroup;

  // ---------------------------------------------------------------------------
  // États UI
  // ---------------------------------------------------------------------------
  isLoading = true;
  isSaving  = false;
  errorMsg: string | null = null;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private faqProfileService: FaqProfileService
  ) {}

  // ---------------------------------------------------------------------------
  // Cycle de vie
  // ---------------------------------------------------------------------------

  ngOnInit(): void {
    this.faqForm = this.fb.group({
      minPrice: [''],
      maxPrice: ['']
    });
    this.loadData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ---------------------------------------------------------------------------
  // Chargement parallèle des deux endpoints
  //
  // getCategoryDefinition() → structure du formulaire (services + questions)
  // getProfile()            → données existantes pour pré-remplir
  //
  // getProfile() peut retourner 404 à la première visite → catchError(of(null))
  // empêche forkJoin de s'arrêter sur cette erreur normale.
  // ---------------------------------------------------------------------------
  loadData(): void {
    this.isLoading = true;
    this.errorMsg  = null;

    forkJoin({
      definition: this.faqProfileService.getCategoryDefinition(),
      profile:    this.faqProfileService.getProfile().pipe(
                    catchError(() => of(null))
                  )
    })
    .pipe(
      takeUntil(this.destroy$),
      finalize(() => this.isLoading = false)
    )
    .subscribe({
      next: ({ definition, profile }) => {
        this.categoryDefinition = definition;
        // Même logique que l'ancien initQuestionsForm() mais depuis le backend
        this.buildDynamicControls(definition);

        if (profile) {
          this.prefillForm(profile);
        }
      },
      error: (err) => {
        this.errorMsg = err?.message ?? 'Impossible de charger le formulaire.';
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Construction dynamique des contrôles — même logique que l'ancien
  // initQuestionsForm(), mais piloté par les données backend
  // ---------------------------------------------------------------------------
  private buildDynamicControls(definition: CategoryDefinition): void {
    definition.questions.forEach(question => {
      if (!this.faqForm.contains(question.id)) {
        this.faqForm.addControl(
          question.id,
          new FormControl(question.type === 'yesno' ? false : '')
        );
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Pré-remplissage du formulaire si un profil existe déjà en base
  // ---------------------------------------------------------------------------
  private prefillForm(profile: FaqProfileResponse): void {
    console.log(":::::::::::::>>>>>>>>>>>>>>>>>" ,profile );
    this.faqForm.patchValue({
      minPrice: profile.minPrice ?? '',
      maxPrice: profile.maxPrice ?? ''
    });

    // Services déjà sélectionnés par le prestataire
    this.selectedServiceIds = new Set(profile.selectedServices.map(s => s.id));

    // Réponses aux questions — convertit "true"/"false" en boolean pour les yesno
    profile.questionsWithAnswers.forEach(qwa => {
      if (this.faqForm.contains(qwa.questionId) && qwa.value !== null) {
        const value = qwa.type === 'yesno' ? qwa.value === 'true' : qwa.value;
        this.faqForm.get(qwa.questionId)?.setValue(value);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Gestion des services (cases à cocher indépendantes du FormGroup)
  // ---------------------------------------------------------------------------
  isServiceSelected(serviceId: number): boolean {
    return this.selectedServiceIds.has(serviceId);
  }

  toggleService(service: ServiceItem): void {
    if (this.selectedServiceIds.has(service.id)) {
      this.selectedServiceIds.delete(service.id);
    } else {
      this.selectedServiceIds.add(service.id);
    }
  }

  // ---------------------------------------------------------------------------
  // Soumission
  // ---------------------------------------------------------------------------
  onSubmit(): void {
    debugger
    if (this.isSaving || !this.categoryDefinition) return;

    this.isSaving = true;
    this.errorMsg = null;

    console.log(this.buildPayload())
    this.faqProfileService
      .saveOrUpdate(this.buildPayload())
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.isSaving = false)
      )
      .subscribe({
        next: (saved) => {
          this.selectedServiceIds = new Set(saved.selectedServices.map(s => s.id));
        },
        error: (err) => {
          this.errorMsg = err?.message ?? 'Erreur lors de la sauvegarde.';
        }
      });
  }

  // ---------------------------------------------------------------------------
  // Construction du payload envoyé au backend
  // ---------------------------------------------------------------------------
  private buildPayload(): FaqProfileRequest {
    const formValue = this.faqForm.value;

    const answers: AnswerPayload[] = this.questions
      .filter(q => {
        const val = formValue[q.id];
        return val !== null && val !== undefined && val !== '';
      })
      .map(q => ({
        questionId: q.id,
        value: String(formValue[q.id]) // boolean → "true"/"false" pour le backend
      }));

    return {
      minPrice:           formValue.minPrice || null,
      maxPrice:           formValue.maxPrice || null,
      selectedServiceIds: Array.from(this.selectedServiceIds),
      answers
    };
  }
}