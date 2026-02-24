package com.habibi.model.prestataire.questionFreq;

import com.habibi.model.PrestataireProfile;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

// Profil FAQ complet d'un prestataire
@Getter
@Setter
@Entity
@Table(name = "prestataire_faq_profiles")
public class PrestataireFaqProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // Lien vers le prestataire (votre entité User/PrestataireProfile existante)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prestataire_id", nullable = false, unique = true)
    private PrestataireProfile prestataireProfile;

    // Fourchette de prix
    private BigDecimal minPrice;
    private BigDecimal maxPrice;

    // Services sélectionnés par le prestataire
    @ManyToMany
    @JoinTable(
            name = "prestataire_selected_services",
            joinColumns = @JoinColumn(name = "faq_profile_id"),
            inverseJoinColumns = @JoinColumn(name = "category_service_id")
    )
    private Set<CategoryService> selectedServices = new HashSet<>();

    // Réponses aux questions
    @OneToMany(mappedBy = "faqProfile", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<QuestionAnswer> answers = new ArrayList<>();
}