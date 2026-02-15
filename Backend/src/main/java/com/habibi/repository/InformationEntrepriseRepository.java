package com.habibi.repository;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.InformationEntreprise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InformationEntrepriseRepository  extends JpaRepository<InformationEntreprise , Integer> {
    Optional<InformationEntreprise> findByPrestataireProfile(PrestataireProfile prestataireProfile);

}
