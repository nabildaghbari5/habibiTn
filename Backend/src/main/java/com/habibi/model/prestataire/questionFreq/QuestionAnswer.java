package com.habibi.model.prestataire.questionFreq;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// Réponse d'un prestataire à une question spécifique
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
        name = "question_answers",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"faq_profile_id", "question_definition_id"}
        )
)
public class QuestionAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "faq_profile_id", nullable = false)
    private PrestataireFaqProfile faqProfile;

    // Référence vers la définition — on ne duplique pas le label ni le type
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_definition_id", nullable = false)
    private QuestionDefinition questionDefinition;

    // Valeur stockée toujours en texte, interprétée selon QuestionDefinition.type
    // Pour YESNO : "true" / "false" | Pour TEXT : valeur libre
    @Column(columnDefinition = "TEXT")
    private String value;


    public QuestionAnswer(PrestataireFaqProfile faqProfile, QuestionDefinition questionDefinition) {
        this.faqProfile = faqProfile;
        this.questionDefinition = questionDefinition;
    }
}
