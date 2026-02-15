package com.habibi.model.prestataire;

import com.habibi.model.PrestataireProfile;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(
        name = "reseaux_sociaux",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "prestataire_id")
        }
)
@Getter
@Setter
public class ReseauxSociaux {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @NotBlank
    private String facebook;
    @NotBlank
    private String instagram;
    @NotBlank
    private String youtube;
    @NotBlank
    private String tiktok;

    @OneToOne
    @JoinColumn(name = "prestataire_id" , nullable = false , unique = true)
    private PrestataireProfile prestataireProfile;
}
