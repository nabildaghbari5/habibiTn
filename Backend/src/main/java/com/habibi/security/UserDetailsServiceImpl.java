package com.habibi.security;

import com.habibi.model.PrestataireProfile;
import com.habibi.repository.PrestataireProfileRepository;
import com.habibi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;
    private final PrestataireProfileRepository prestataireRepository;

    @Override
    public UserDetails loadUserByUsername(String login) {

        // email prestataire
        if (login.contains("@")) {
            return userRepository.findByPrestataireProfile_Email(login)
                    .orElseThrow(() ->
                            new UsernameNotFoundException("Prestataire introuvable")
                    );
        }

        // phone client / prestataire
        return userRepository.findByPhoneNumber(login)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Utilisateur introuvable")
                );
    }
}