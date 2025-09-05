package com.unalsrmr.service;

import com.unalsrmr.entity.Employee;
import com.unalsrmr.entity.Project;
import com.unalsrmr.repository.IEmployeeRepository;
import com.unalsrmr.repository.IProjectRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {
    private final IProjectRepository projeRepository;
    private final IEmployeeRepository employeeRepository;
    @Autowired
    public ProjectService(IProjectRepository iProjectRepository, IEmployeeRepository employeeRepository) {
        this.projeRepository = iProjectRepository;
        this.employeeRepository = employeeRepository;
    }
    public Project addProject(Project project){
        return projeRepository.save(project);
    }
    @Transactional
    public Project deleteProject(Integer id){
        Project project = projeRepository.findById(id).orElseThrow(()->new RuntimeException("Project not found"));
        for (Employee emp : project.getEmployees()) {
            emp.getProjects().remove(project); // Employee tarafını güncelle
        }
        project.getEmployees().clear();
        projeRepository.delete(project);
        return project;
    }
    public Project updateProject(Integer id, Project project) {
        Project existingProject = projeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if (project.getTitle() != null) existingProject.setTitle(project.getTitle());
        if (project.getDescription() != null) existingProject.setDescription(project.getDescription());
        if (project.getDeadline() != null) existingProject.setDeadline(project.getDeadline());
        if (project.getStatus() != null) existingProject.setStatus(project.getStatus());

        return projeRepository.save(existingProject);
    }

    public List<Project> getAllProjects() {
        return projeRepository.findAll();
    }
    public Project getProjectById(Integer id) {
        Optional<Project> project = projeRepository.findById(id);
        return project.orElse(null);
    }

    public Project addEmployeeToProject(Integer projectId, Integer employeeId) {
        Project project = projeRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        if (!project.getEmployees().contains(employee)) {
            project.getEmployees().add(employee);
            employee.getProjects().add(project);
            employeeRepository.save(employee);
        }
        return projeRepository.save(project);
    }

    public Project removeEmployeeFromProject(Integer projectId, Integer employeeId) {
        Project project = projeRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        project.getEmployees().remove(employee);
        employee.getProjects().remove(project);
        employeeRepository.save(employee);
        return projeRepository.save(project);
    }
}
