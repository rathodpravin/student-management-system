package com.example.studentmanagement.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

/** Data coming IN from the client (validated). Entities are never exposed directly. */
public record StudentRequest(
        @NotBlank(message = "First name is required")
        @Size(max = 50, message = "First name must be at most 50 characters")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 50, message = "Last name must be at most 50 characters")
        String lastName,

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        String email,

        @Pattern(regexp = "^[0-9]{10,15}$", message = "Phone must be 10 to 15 digits")
        String phone,

        @Past(message = "Date of birth must be in the past")
        LocalDate dateOfBirth,

        @NotBlank(message = "Course is required")
        String course,

        String department,

        @Size(max = 255, message = "Address must be at most 255 characters")
        String address
) {}
