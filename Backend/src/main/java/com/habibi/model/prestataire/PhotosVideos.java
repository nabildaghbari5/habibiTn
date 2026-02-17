package com.habibi.model.prestataire;

import com.habibi.model.PrestataireProfile;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "photos_videos")
@Getter
@Setter
public class PhotosVideos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotBlank
    private String url;

    @Enumerated(EnumType.STRING)
    private MediaType type; // PHOTO ou VIDEO

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prestataire_id", nullable = false)
    private PrestataireProfile prestataireProfile;
}
