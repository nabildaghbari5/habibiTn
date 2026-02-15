package com.habibi.repository;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.ReseauxSociaux;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReseauxSociauxRepository extends JpaRepository<ReseauxSociaux , Integer> {

    Optional<ReseauxSociaux>  findByPrestataireProfile(PrestataireProfile prestataireProfile);
}
