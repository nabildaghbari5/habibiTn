package com.habibi.repository;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.prestataire.PhotosVideos;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PhotosVideosRepository extends JpaRepository<PhotosVideos , Integer> {

    List<PhotosVideos> findByPrestataireProfile_Id(@Param("id") Integer id);
    List<PhotosVideos> findByPrestataireProfile(PrestataireProfile prestataireProfile);
}
