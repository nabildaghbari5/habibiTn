package com.habibi.authController;


import com.habibi.dto.ClientProfileDto;
import com.habibi.dto.PrestataireProfileDto;
import com.habibi.model.User;
import jakarta.mail.MessagingException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.management.relation.RoleNotFoundException;
import java.io.IOException;

@RestController
@RequestMapping("api/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService service;


    @PostMapping("/register/prestataire")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<PrestataireProfileDto> registerPrestataire(
            @Valid @RequestBody PrestataireRegistrationRequest request
    ) throws MessagingException, RoleNotFoundException {

        PrestataireProfileDto dto = service.registerPrestataire(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }

    @PostMapping("/register/client")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ClientProfileDto> registerClient(@Valid @RequestBody ClientRegistrationRequest request
    ) throws MessagingException, RoleNotFoundException {

        ClientProfileDto dto = service.registerClient(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }



    @PostMapping("/send-email")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Void> sendEmail(@RequestBody User user) throws MessagingException {
        service.sendValidationEmail(user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody @Valid AuthenticationRequest request ,
            HttpServletResponse response
        ){
            return ResponseEntity.ok(service.authenticate(request , response));
        }

    @PostMapping("/refresh")
    public ResponseEntity<AuthenticationResponse> refreshToken(
            HttpServletRequest request,
            HttpServletResponse response
    ) throws IOException {
        Cookie[] cookies = request.getCookies();

        if (cookies == null) {
            System.out.println("🚨 Aucun cookie trouvé !");
        }
        return  ResponseEntity.ok(service.refreshToken(request, response));
    }

    @GetMapping("/activate-account")
    public void confirm(
            @RequestParam String token
    ) throws MessagingException {
        service.activateAccount(token);
    }

    @PostMapping("/password-reset-request")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public ResponseEntity<?> resetPasswordRequest(@RequestBody PasswordResetRequest passwordResetRequest) throws MessagingException {
        service.resetPasswordRequest(passwordResetRequest);
        return ResponseEntity.accepted().build();
    }


    @PatchMapping("/password-reset/{token}")
    public void resetPassword(@PathVariable String token ,@RequestBody PasswordResetRequest passwordResetRequest){
        service.resetPassword(token, passwordResetRequest);
    }






}
