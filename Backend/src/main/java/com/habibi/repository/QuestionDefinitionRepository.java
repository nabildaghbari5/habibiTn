package com.habibi.repository;

import com.habibi.model.prestataire.questionFreq.QuestionDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuestionDefinitionRepository  extends JpaRepository<QuestionDefinition , String> {
}
