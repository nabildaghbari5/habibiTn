package com.habibi.repository;

import com.habibi.model.prestataire.questionFreq.CategoryService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryServiceRepository extends JpaRepository<CategoryService, Integer> {
}