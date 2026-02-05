package com.habibi.repository;

import com.habibi.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {



    boolean existsByPhoneNumber(String phoneNumber);

    Optional<User> findByPhoneNumber(String email);

    Optional<User> findByPrestataireProfile_Email(String email);

    /**
     * Récupère un User avec ses profils (Prestataire + Client) en une seule requête
     * selon le phoneNumber
     */
    @Query("SELECT u FROM User u " +
            "LEFT JOIN FETCH u.prestataireProfile " +
            "LEFT JOIN FETCH u.clientProfile " +
            "WHERE u.phoneNumber = :phoneNumber")
    Optional<User> findUserWithProfilesByPhoneNumber(@Param("phoneNumber") String phoneNumber);

    /**
     * Récupère un User avec ses profils par email de prestataire
     */
    @Query("SELECT u FROM User u " +
            "LEFT JOIN FETCH u.prestataireProfile " +
            "LEFT JOIN FETCH u.clientProfile " +
            "WHERE u.prestataireProfile.email = :email")
    Optional<User> findUserWithProfilesByPrestataireEmail(@Param("email") String email);

}
