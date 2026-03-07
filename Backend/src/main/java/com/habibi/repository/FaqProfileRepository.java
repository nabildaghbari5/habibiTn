package com.habibi.repository;

import com.habibi.model.prestataire.questionFreq.PrestataireFaqProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FaqProfileRepository extends JpaRepository<PrestataireFaqProfile, Integer> {

    /**
     * Recherche par l'objet PrestataireProfile (relation @OneToOne).
     * Utilisé dans le service pour le findByPrestataireProfile(profile).
     */
    Optional<PrestataireFaqProfile> findByPrestataireProfileId(Integer prestataireProfileId);

    /**
     * Requête optimisée avec JOIN FETCH pour éviter le problème N+1.
     * Charge en une seule requête SQL :
     *   - le profil FAQ
     *   - toutes les réponses + leurs définitions de questions
     *   - tous les services sélectionnés
     */
    @Query("""
        SELECT p FROM PrestataireFaqProfile p
        LEFT JOIN FETCH p.answers a
        LEFT JOIN FETCH a.questionDefinition
        LEFT JOIN FETCH p.selectedServices
        WHERE p.prestataireProfile.id = :prestataireProfileId
    """)
    Optional<PrestataireFaqProfile> findByPrestataireProfileIdWithDetails(
            @Param("prestataireProfileId") Integer prestataireProfileId);

    // Requête 1 : charge answers + leurs définitions
    @Query("""
        SELECT p FROM PrestataireFaqProfile p
        LEFT JOIN FETCH p.answers a
        LEFT JOIN FETCH a.questionDefinition
        WHERE p.prestataireProfile.id = :prestataireProfileId
    """)
    Optional<PrestataireFaqProfile> findByPrestataireProfileIdWithAnswers(
            @Param("prestataireProfileId") Integer prestataireProfileId
    );

    // Requête 2 : charge selectedServices (même entité, déjà en cache de session)
    @Query("""
        SELECT p FROM PrestataireFaqProfile p
        LEFT JOIN FETCH p.selectedServices
        WHERE p.prestataireProfile.id = :prestataireProfileId
    """)
    Optional<PrestataireFaqProfile> findByPrestataireProfileIdWithServices(
            @Param("prestataireProfileId") Integer prestataireProfileId
    );
}
