package com.habibi.repository;

import com.habibi.model.prestataire.questionFreq.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, String> {

    /**
     * Charge la catégorie avec ses services et questions en une seule requête.
     * Évite les requêtes lazy loading multiples lors de la construction du CategoryDefinitionDto.
     */
    @Query("""
        SELECT c FROM Category c
        LEFT JOIN FETCH c.services
        LEFT JOIN FETCH c.questions
        WHERE c.id = :categoryId
    """)
    Optional<Category> findByIdWithDetails(@Param("categoryId") String categoryId);
}