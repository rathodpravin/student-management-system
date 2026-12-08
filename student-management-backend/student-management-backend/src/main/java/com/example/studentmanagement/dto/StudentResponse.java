package com.example.studentmanagement.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** Data going OUT to the client. */
public record StudentResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        String phone,
        LocalDate dateOfBirth,
        String course,
        String department,
        String address,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
