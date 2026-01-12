package com.habibi.authController;


import com.habibi.dto.ClientProfileDto;
import com.habibi.dto.PrestataireProfileDto;
import com.habibi.email.EmailService;
import com.habibi.email.EmailTemplateName;
import com.habibi.mapper.UserMapper;
import com.habibi.model.*;
import com.habibi.repository.ClientProfileRepository;
import com.habibi.repository.PrestataireProfileRepository;
import com.habibi.repository.UserRepository;
import com.habibi.security.JwtService;
import com.habibi.token.Token;
import com.habibi.token.TokenRepository;
import jakarta.mail.MessagingException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UserRepository userRepository ;
    private final UserMapper userMapper;
    private final PrestataireProfileRepository prestataireProfileRepository ;
    private final ClientProfileRepository clientProfileRepository ;
    private final TokenRepository tokenRepository ;
    private final PasswordEncoder passwordEncoder ;
    private final EmailService emailService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Value("${application.mailing.frontend.activation-url}")
    private  String activationUrl;
    @Value("${application.mailing.frontend.resetPassword-url}")
    private  String resetPasswordUrl;


    public PrestataireProfileDto registerPrestataire(PrestataireRegistrationRequest request) {

        // 1️⃣ Vérifier email unique
        if (prestataireProfileRepository.existsByEmail(request.getEmail())  || userRepository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new IllegalArgumentException("Email already exists");
        }

        // 2️⃣ Créer USER (auth uniquement)
        User user = User.builder()
                .fullName(request.getFullName())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .role(Role.PRESTATAIRE)
                .enabled(true)
                .accountLocked(false)
                .build();

        userRepository.save(user);

        // 3️⃣ Créer PROFIL PRESTATAIRE
        PrestataireProfile profile = new PrestataireProfile();
        profile.setEmail(request.getEmail());
        profile.setBusinessName(request.getBusinessName());
        profile.setCategory(request.getCategory());
        profile.setUser(user);

        prestataireProfileRepository.save(profile);

        // 4️⃣ Lier le profil au user (optionnel mais propre)
        user.setPrestataireProfile(profile);

        // 5️⃣ Retourner DTO optimisé
        return userMapper.toPrestataireProfileDto(user);
    }


    public ClientProfileDto registerClient(ClientRegistrationRequest request) {

        // 1️⃣ Vérifier unicité phoneNumber (CLIENT)
        if (userRepository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        // 2️⃣ Créer USER (auth uniquement)
        User user = User.builder()
                .fullName(request.getFullName())
                .phoneNumber(request.getPhoneNumber())
                .role(Role.CLIENT)
                .enabled(true)
                .accountLocked(false)
                .build();


        userRepository.save(user);

        // 3️⃣ Créer PROFIL CLIENT
        ClientProfile clientProfile = new ClientProfile();
        clientProfile.setWeddingYear(request.getWeddingYear());
        clientProfile.setWeddingMonth(request.getWeddingMonth());
        clientProfile.setClientRole(request.getClientRole());
        clientProfile.setUser(user);

        clientProfileRepository.save(clientProfile);

        // 4️⃣ Lier le profil au user (propre)
        user.setClientProfile(clientProfile);

        // 5️⃣ Retour DTO optimisé
        return userMapper.toClientProfileDto(user);
    }



    public void sendValidationEmail(User user) throws MessagingException {
        var newToken = generateAndSaveActivationToken(user);
        // send email

    }

    private String generateAndSaveActivationToken(User user) {
        String generatedToken = generateActivationCode(6);
        var token = Token.builder()
                .token(generatedToken)
                .user(user)
                .build();
        //tokenRepository.save(token);
        return generatedToken ;
    }

    private String generateActivationCode(int length) {
        String  characters = "0123456789";
        StringBuilder codeBuilder = new StringBuilder();
        SecureRandom secureRandom = new SecureRandom();
        for(int i=0 ; i< length ; i++){
            int randomIndex = secureRandom.nextInt(characters.length()); // 0...9
            codeBuilder.append(characters.charAt(randomIndex));
        }
        return codeBuilder.toString() ;
    }


    public AuthenticationResponse authenticate(
            AuthenticationRequest request,
            HttpServletResponse response
    ) {

        User user;

    /* =========================
       CAS 1 : CLIENT (phone only)
       ========================= */
        if (request.getUserType() == Role.CLIENT) {

            user = userRepository.findByPhoneNumber(request.getLogin())
                    .orElseThrow(() ->
                            new RuntimeException("Client introuvable")
                    );
        }
    /* ==============================
       CAS 2 : PRESTATAIRE (login + password)
       ============================== */
        else {

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getLogin(),   // email OU phone
                            request.getPassword()
                    )
            );

            user = (User) authentication.getPrincipal();
        }

    /* =========================
       GÉNÉRATION DES TOKENS
       ========================= */

        Map<String, Object> claims = new HashMap<>();
        claims.put("fullName", user.getFullName());
        claims.put("role", user.getRole().name());

        String accessToken = jwtService.generateToken(claims, user);
        String refreshToken = jwtService.generateRefreshToken(user);

    /* =========================
       REFRESH TOKEN → COOKIE HTTP-ONLY
       ========================= */

        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken", refreshToken)
                .httpOnly(true)          // ❌ inaccessible via JS (XSS protection)
                .secure(true)            // HTTPS uniquement
                .sameSite("Strict")      // Protection CSRF
                .path("/")               // accessible sur toute l’API
                .maxAge(7 * 24 * 60 * 60) // 7 jours
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, refreshCookie.toString());

    /* =========================
       RÉPONSE API
       ========================= */

        return AuthenticationResponse.builder()
                .token(accessToken)     // Access Token → Frontend
                .id(user.getId())
                .email(user.getUsername())
                .role(user.getRole())
                .build();
    }



    public AuthenticationResponse refreshToken(
            HttpServletRequest request,
            HttpServletResponse response
    ) throws IOException {
        // Récupérer le refreshToken depuis le cookie HTTP-Only
        Cookie[] cookies = request.getCookies();

        if (cookies == null) {
            System.out.println("🚨 Aucun cookie trouvé !");
            return AuthenticationResponse.builder().build();
        }

        String refreshToken = null;
        for (Cookie cookie : cookies) {
            if ("refreshToken".equals(cookie.getName())) {
                refreshToken = cookie.getValue();
                System.out.println(":::::::::::>>>>>>>>>>>" + refreshToken);
                break;
            }
        }

        if (refreshToken == null) {
            System.out.println("🚨 Aucun refreshToken trouvé !");
            return AuthenticationResponse.builder().build();
        }

        // Vérifier la validité du refreshToken
        final String userEmail = jwtService.extractUsername(refreshToken);
        if (userEmail == null) {
            System.out.println("🚨 Impossible d'extraire l'email depuis le refreshToken !");
            return AuthenticationResponse.builder().build();
        }

        var user = userRepository.findByPhoneNumber(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé"));

        if (!jwtService.isTokenValid(refreshToken, user)) {
            return AuthenticationResponse.builder().build();
        }

        // Générer un nouveau access_token
        var accessToken = jwtService.generateToken(user);

        return AuthenticationResponse.builder()
                .token(accessToken)
                .build();

    }

    public void activateAccount(String token) {
    }

    public void resetPasswordRequest(PasswordResetRequest passwordResetRequest) {
    }

    public void resetPassword(String token, PasswordResetRequest passwordResetRequest) {
    }



}
