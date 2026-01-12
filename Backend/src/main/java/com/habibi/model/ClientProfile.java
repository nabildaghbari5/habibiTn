package com.habibi.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "client_profiles")
@Getter
@Setter
public class ClientProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;


    private Integer weddingYear;
    private Integer weddingMonth;

    @Enumerated(EnumType.STRING)
    private ClientRole clientRole; // MARIEE, MARIE, AUTRES

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}
