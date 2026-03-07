package com.habibi.model.prestataire;

import com.habibi.model.PrestataireProfile;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(
        name = "promotions",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "prestataire_id")
        }
)
@Getter
@Setter
public class Promotions {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @NotBlank
    private String discountDescription;
    @NotBlank
    private String discountPercentage;
    @NotBlank
    @Size(min = 10, max = 2000)
    @Column(length = 2000)
    private String description;
    @OneToOne
    @JoinColumn(name = "prestataire_id" , nullable = false , unique = true)
    private PrestataireProfile prestataireProfile;
}
