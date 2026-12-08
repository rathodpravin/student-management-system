package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentService {
    StudentResponse create(StudentRequest request);
    StudentResponse getById(Long id);
    Page<StudentResponse> getAll(String search, Pageable pageable);
    StudentResponse update(Long id, StudentRequest request);
    void delete(Long id);
}
