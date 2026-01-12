package com.habibi.repository;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PrestataireProfileRepository extends JpaRepository<PrestataireProfile , Integer> {

    Optional<PrestataireProfile> findByEmail(String email);
    boolean existsByEmail(String email);
}
