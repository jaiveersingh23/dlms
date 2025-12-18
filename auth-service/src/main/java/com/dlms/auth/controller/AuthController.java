package com.dlms.auth.controller;

import com.dlms.auth.model.User;
import com.dlms.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        // Default role
        if (user.getRole() == null)
            user.setRole("PATIENT");

        User saved = userRepository.save(user);

        return saved;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> creds) {
        String email = creds.get("email");
        String password = creds.get("password");

        User user = userRepository.findByEmail(email);
        if (user != null && passwordEncoder.matches(password, user.getPassword())) {
            // Generate JWT (mocked for brevity, add JJWT logic here if strict)
            Map<String, Object> res = new HashMap<>();
            res.put("token", "mock-jwt-token-" + user.getId());
            res.put("user", user);
            return res;
        }
        throw new RuntimeException("Invalid credentials");
    }
}
