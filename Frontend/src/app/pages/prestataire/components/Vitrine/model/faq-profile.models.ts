// =============================================================================
// faq-profile.models.ts
// Modèles TypeScript alignés exactement avec les DTOs Spring Boot
// =============================================================================

// -----------------------------------------------------------------------------
// Réponse de GET /api/faq/category-definition
// -----------------------------------------------------------------------------
export interface ServiceItem {
  id: number;
  name: string;
}

export interface QuestionDefinition {
  id: string;
  label: string;
  type: 'text' | 'yesno';
}

export interface CategoryDefinition {
  categoryId: string;
  categoryLabel: string;
  availableServices: ServiceItem[];
  questions: QuestionDefinition[];
}

// -----------------------------------------------------------------------------
// Réponse de GET /api/faq/profile
// -----------------------------------------------------------------------------
export interface QuestionWithAnswer {
  questionId: string;
  label: string;
  type: 'text' | 'yesno';
  value: string | null; // null = pas encore répondu
}

export interface FaqProfileResponse {
  id: number;
  minPrice: number | null;
  maxPrice: number | null;
  categoryId: string;
  selectedServices: ServiceItem[];
  questionsWithAnswers: QuestionWithAnswer[];
}

// -----------------------------------------------------------------------------
// Corps de PUT /api/faq/profile
// -----------------------------------------------------------------------------
export interface AnswerPayload {
  questionId: string;
  value: string; // "true"/"false" pour yesno, texte libre pour text
}

export interface FaqProfileRequest {
  minPrice: number | null;
  maxPrice: number | null;
  selectedServiceIds: number[];
  answers: AnswerPayload[];
}

// -----------------------------------------------------------------------------
// Structure de réponse d'erreur du backend (GlobalExceptionHandler)
// -----------------------------------------------------------------------------
export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  fieldErrors?: { [key: string]: string };
}