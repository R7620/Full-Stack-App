package com.raj.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.raj.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}
