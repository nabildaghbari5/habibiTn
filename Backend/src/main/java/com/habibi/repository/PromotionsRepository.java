package com.habibi.repository;

import com.habibi.dto.prestataire.PromotionsDto;
import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.Promotions;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PromotionsRepository extends JpaRepository<Promotions , Integer> {

    Optional<Promotions> findByPrestataireProfile(PrestataireProfile prestataireProfile);

}
