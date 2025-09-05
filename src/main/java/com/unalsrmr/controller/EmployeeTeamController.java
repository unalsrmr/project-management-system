package com.unalsrmr.controller;

import com.unalsrmr.entity.EmployeeTeam;
import com.unalsrmr.service.EmployeeTeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employeeTeam")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeTeamController {
    private final EmployeeTeamService employeeTeamService;
    @Autowired
    public EmployeeTeamController(EmployeeTeamService employeeTeamService) {
        this.employeeTeamService = employeeTeamService;
    }
    @GetMapping()
    public List<EmployeeTeam> getEmployeeTeams() {
        return employeeTeamService.getAllEmployeeTeams();
    }
    @GetMapping("/{id}")
    public EmployeeTeam getEmployeeTeamById(@PathVariable Integer id) {
        return employeeTeamService.getEmployeById(id);
    }
    @PostMapping()
    public EmployeeTeam addEmployeeTeam(@RequestBody EmployeeTeam employeeTeam) {
        return employeeTeamService.addEmployeeTeam(employeeTeam);
    }
    @PatchMapping("/{id}")
    public EmployeeTeam updateEmployeeTeam(@PathVariable Integer id, @RequestBody EmployeeTeam employeeTeam) {
        return employeeTeamService.updateEmployeeTeam(id, employeeTeam);
    }
    @PatchMapping("/{id}/inactive")
    public void InactiveEmployeeFromTeam(@PathVariable Integer id) {
        employeeTeamService.InactiveEmployeeFromTeam(id);
    }
    @DeleteMapping("/{id}")
    public void removeEmployeeFromTeam(@PathVariable Integer id) {
        employeeTeamService.removeEmployeeFromTeam(id);
    }
}
