package com.habibi.repository;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.PrestataireLocalisation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PrestataireLocalisationRepository extends JpaRepository<PrestataireLocalisation , Integer> {
   Optional<PrestataireLocalisation> findByPrestataireProfile(PrestataireProfile prestataireProfile) ;
}
