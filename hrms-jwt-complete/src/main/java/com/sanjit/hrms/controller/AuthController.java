
package com.sanjit.hrms.controller;

import com.sanjit.hrms.dto.LoginDto;
import com.sanjit.hrms.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtUtil jwtUtil;

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody(required = false) LoginDto dto){
        if (dto == null || dto.getUsername() == null || dto.getPassword() == null) {
            return ResponseEntity.badRequest().body("Username and password are required");
        }

        if(dto.getUsername().equals("admin") && dto.getPassword().equals("admin123")){
            return ResponseEntity.ok(jwtUtil.generateToken(dto.getUsername()));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Username or Password");
    }
}
