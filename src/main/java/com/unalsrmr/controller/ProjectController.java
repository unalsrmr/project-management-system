package com.unalsrmr.controller;

import com.unalsrmr.entity.Project;
import com.unalsrmr.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/project")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectController {
    private final ProjectService projeService;

    @Autowired
    public ProjectController(ProjectService projeService) {
        this.projeService = projeService;
    }
    @GetMapping("/{id}")
    public Project getProjectById(@PathVariable Integer id) {
        return projeService.getProjectById(id);
    }
    @GetMapping()
    public List<Project> getAllProjects() {
        return projeService.getAllProjects();
    }
    @PostMapping()
    public Project createProject(@RequestBody Project project) {
        return projeService.addProject(project);
    }
    @DeleteMapping("/{id}")
    public Project deleteProject(@PathVariable Integer id) {
        return projeService.deleteProject(id);
    }
    @PatchMapping("/{id}")
    public Project updateProject(@PathVariable Integer id, @RequestBody Project project) {
        return projeService.updateProject(id, project);
    }
    // Employee ekleme
    @PostMapping("/{projectId}/employees/{employeeId}")
    public Project addEmployeeToProject(@PathVariable Integer projectId, @PathVariable Integer employeeId) {
        return projeService.addEmployeeToProject(projectId, employeeId);
    }

    // Employee çıkarma
    @DeleteMapping("/{projectId}/employees/{employeeId}")
    public Project removeEmployeeFromProject(@PathVariable Integer projectId, @PathVariable Integer employeeId) {
        return projeService.removeEmployeeFromProject(projectId, employeeId);
    }
}
