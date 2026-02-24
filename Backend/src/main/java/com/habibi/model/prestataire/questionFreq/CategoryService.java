package com.habibi.model.prestataire.questionFreq;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

// Service disponible dans une catégorie (ex: "Photos", "Vidéos", "Drone")
@Getter
@Setter
// CategoryService.java
@Entity
@Table(name = "category_services")
public class CategoryService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @Column(nullable = false, length = 100)
    private String name;

    // UN SEUL mapping, explicite
    @Column(name = "display_order")
    private int displayOrder;
}