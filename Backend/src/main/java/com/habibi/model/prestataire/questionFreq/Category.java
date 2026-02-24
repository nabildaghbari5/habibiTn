package com.habibi.model.prestataire.questionFreq;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;


// Catégorie métier
@Getter
@Setter
@Entity
@Table(name = "categories")
public class Category {

    @Id
    @Column(length = 50)
    private String id; // "photographe", "musique", etc.

    @Column(nullable = false, length = 100)
    private String label;

    // Category.java — APRÈS (correct)
    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    private Set<CategoryService> services = new LinkedHashSet<>();



    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    private Set<QuestionDefinition> questions = new LinkedHashSet<>();
}