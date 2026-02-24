package com.habibi.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "prestataire_profiles")
@Getter
@Setter
public class PrestataireProfile  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Column(unique = true, nullable = false)
    private String email;
    private String businessName;

    /***
     * // Option future — PrestataireProfile.java
     * @ManyToOne(fetch = FetchType.LAZY)
     * @JoinColumn(name = "category_id")
     * private Category category; // Entité complète au lieu de String
     */
    private String category;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
}
