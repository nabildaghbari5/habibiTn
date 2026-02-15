package com.habibi.service.serviceImpl;

import com.habibi.model.PrestataireProfile;
import com.habibi.model.User;
import com.habibi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserContextService {

    private final UserRepository userRepository;

    public PrestataireProfile getCurrentPrestataireProfile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !(auth.getPrincipal() instanceof User user)) {
            throw new IllegalStateException("Utilisateur non connecté");
        }

        return user.getPrestataireProfile();
    }
}