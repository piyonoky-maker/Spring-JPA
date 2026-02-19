package com.example.demo.repository;

import com.example.demo.dto.SignupRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthenticationRepository extends JpaRepository<SignupRequest, Long> {
}
