package com.habibi.service.serviceImpl;

import com.habibi.dto.UserDto;
import com.habibi.exception.NotFoundException;
import com.habibi.mapper.UserMapper;
import com.habibi.model.User;
import com.habibi.repository.UserRepository;
import com.habibi.service.UserService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository ;
    private final UserMapper userMapper ;

    @Override
    public UserDto getCurrentUser() {
        // Récupérer l'authentification
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new AccessDeniedException("Non authentifié");
        }

        // Récupérer l'identifiant principal (phoneNumber ou email)
        String username;

        if (auth.getPrincipal() instanceof User) {
            username = ((User) auth.getPrincipal()).getPhoneNumber();
        } else if (auth.getPrincipal() instanceof String) {
            // cas typique lors du JWTFilter : le principal est le username extrait du token
            username = (String) auth.getPrincipal();
        } else {
            throw new IllegalStateException("Principal inattendu: " + auth.getPrincipal().getClass());
        }

        // Chercher l'utilisateur avec ses profils
        Optional<User> optionalUser = userRepository.findUserWithProfilesByPhoneNumber(username);

        // Si on ne trouve pas par phoneNumber, essayer comme prestataire par email
        if (optionalUser.isEmpty()) {
            optionalUser = userRepository.findUserWithProfilesByPrestataireEmail(username);
        }

        // Lever une exception si toujours rien
        User user = optionalUser.orElseThrow(() -> new EntityNotFoundException("Utilisateur introuvable"));

        // Mapper vers DTO
        return userMapper.toUserDto(user);
    }


    private User getAuthenticatedUser(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AccessDeniedException("Utilisateur non authentifié");
        }
        return (User) authentication.getPrincipal();
    }

    @Override
    public UserDto create(UserDto dto) {
        return null;
    }

    @Override
    public UserDto update(Integer integer, UserDto dto) throws NotFoundException {
        return null;
    }

    @Override
    public UserDto findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<UserDto> findAll() {
        return null;
    }

    @Override
    public Page<UserDto> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
