package com.habibi.model.prestataire.questionFreq;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

// Définition d'une question pour une catégorie donnée
@Getter
@Setter
@Entity
@Table(name = "question_definitions")
public class QuestionDefinition {

    @Id
    @Column(length = 80)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(nullable = false)
    private String label;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private QuestionType type;

    // UN SEUL mapping, explicite
    @Column(name = "display_order")
    private int displayOrder;
}