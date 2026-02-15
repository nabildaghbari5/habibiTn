package com.habibi.model.prestataire;

import com.habibi.model.PrestataireProfile;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(
        name = "prestataire_localisation",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "prestataire_id")
        }
)
@Getter
@Setter
public class PrestataireLocalisation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String address ;
    private String postalCode ;
    private String city ;
    private String region ;
    @OneToOne
    @JoinColumn(name = "prestataire_id" , nullable = false , unique = true)
    private PrestataireProfile prestataireProfile;
}
