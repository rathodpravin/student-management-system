package com.example.studentmanagement.service.impl;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateResourceException;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.service.StudentService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentServiceImpl.class);

    private final StudentRepository repository;

    public StudentServiceImpl(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public StudentResponse create(StudentRequest request) {
        if (repository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Student with email " + request.email() + " already exists");
        }
        Student saved = repository.save(toEntity(new Student(), request));
        log.debug("Created student id={}", saved.getId());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return toResponse(findOrThrow(id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<StudentResponse> getAll(String search, Pageable pageable) {
        Page<Student> page = (search == null || search.isBlank())
                ? repository.findAll(pageable)
                : repository.search(search.trim(), pageable);
        return page.map(this::toResponse);
    }

    @Override
    public StudentResponse update(Long id, StudentRequest request) {
        Student student = findOrThrow(id);
        if (repository.existsByEmailAndIdNot(request.email(), id)) {
            throw new DuplicateResourceException("Another student already uses email " + request.email());
        }
        return toResponse(repository.save(toEntity(student, request)));
    }

    @Override
    public void delete(Long id) {
        repository.delete(findOrThrow(id));
        log.debug("Deleted student id={}", id);
    }

    // ---------- helpers ----------
    private Student findOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    private Student toEntity(Student s, StudentRequest r) {
        s.setFirstName(r.firstName());
        s.setLastName(r.lastName());
        s.setEmail(r.email());
        s.setPhone(r.phone());
        s.setDateOfBirth(r.dateOfBirth());
        s.setCourse(r.course());
        s.setDepartment(r.department());
        s.setAddress(r.address());
        return s;
    }

    private StudentResponse toResponse(Student s) {
        return new StudentResponse(s.getId(), s.getFirstName(), s.getLastName(), s.getEmail(), s.getPhone(),
                s.getDateOfBirth(), s.getCourse(), s.getDepartment(), s.getAddress(),
                s.getCreatedAt(), s.getUpdatedAt());
    }
}
