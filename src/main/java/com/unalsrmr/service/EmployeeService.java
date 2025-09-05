package com.unalsrmr.service;

import com.unalsrmr.dto.DtoEmployee;
import com.unalsrmr.entity.Employee;
import com.unalsrmr.entity.Project;
import com.unalsrmr.repository.IEmployeeRepository;
import com.unalsrmr.repository.IEmployeeTeamRepository;
import com.unalsrmr.repository.IProjectRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService{
    private final IEmployeeRepository employeeRepository;
    private final IProjectRepository projectRepository;
    private final IEmployeeTeamRepository employeeTeamRepository;
    private final PasswordEncoder passwordEncoder;
    @Autowired
    public EmployeeService(IEmployeeRepository employeeRepository, IProjectRepository projectRepository, IEmployeeTeamRepository employeeTeamRepository, PasswordEncoder passwordEncoder) {
        this.employeeRepository = employeeRepository;
        this.projectRepository = projectRepository;
        this.employeeTeamRepository = employeeTeamRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<DtoEmployee> getAllEmployees() {
        List<DtoEmployee> dtoEmployee = new ArrayList<>();
        for(Employee employee: employeeRepository.findAll()) {
            DtoEmployee dtoEmployee1 = new DtoEmployee();
            BeanUtils.copyProperties(employee, dtoEmployee1);
            dtoEmployee.add(dtoEmployee1);
        }
        return dtoEmployee;
    }
    public DtoEmployee getEmployeeById(int id) {
        DtoEmployee dtoEmployee = new DtoEmployee();
        for(Employee employee : employeeRepository.findAll()){
            if(employee.getId().equals(id)){
                BeanUtils.copyProperties(employee,dtoEmployee);
                return dtoEmployee;
            }
        }
        return dtoEmployee;
    }
    @Transactional
    public Employee deleteEmployee(Integer id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        // EmployeeTeam ilişkilerini kes //One to many silme
        employeeTeamRepository.deleteByEmployeeId(id);

        // Employee_Project join tablosundaki ilişkileri kes /Many to many silme
        for (Project project : employee.getProjects()) {
            project.getEmployees().remove(employee);
        }
        employee.getProjects().clear();

        // Employee'yi sil
        employeeRepository.delete(employee);

        return employee;
    }

    public Employee updateEmployee(Integer id, Employee employee) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        if (employee.getName() != null) {
            existingEmployee.setName(employee.getName());
        }
        if (employee.getEmail() != null) {
            existingEmployee.setEmail(employee.getEmail());
        }
        if (employee.getPosition() != null) {
            existingEmployee.setPosition(employee.getPosition());
        }
        if (employee.getUsername() != null) {
            existingEmployee.setUsername(employee.getUsername());
        }
        if (employee.getPassword() != null) {
            String encodedPassword = passwordEncoder.encode(employee.getPassword());
            existingEmployee.setPassword(encodedPassword);
        }
        if (employee.getRole() != null) {
            existingEmployee.setRole(employee.getRole());
        }

        return employeeRepository.save(existingEmployee);
    }
    public Employee addEmployee(Employee employee) {
        String encodedPassword = passwordEncoder.encode(employee.getPassword());
        employee.setPassword(encodedPassword);
        return employeeRepository.save(employee);
    }
}

