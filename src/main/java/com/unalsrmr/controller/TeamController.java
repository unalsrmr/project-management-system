package com.unalsrmr.controller;

import com.unalsrmr.entity.EmployeeTeam;
import com.unalsrmr.entity.Team;
import com.unalsrmr.service.EmployeeTeamService;
import com.unalsrmr.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teams")
@CrossOrigin(origins = "http://localhost:3000")
public class TeamController {
    private final TeamService teamService;
    private final EmployeeTeamService employeeTeamService;
    @Autowired
    public TeamController(TeamService teamService, EmployeeTeamService employeeTeamService) {
        this.teamService = teamService;
        this.employeeTeamService = employeeTeamService;
    }
    @GetMapping()
    public List<Team> getAllTeam() {
        return teamService.getAllTeam();
    }
    @GetMapping("/{id}")
    public Team getTeamById(@PathVariable Integer id) {
        return teamService.getById(id);
    }
    @PostMapping()
    public Team createTeam(@RequestBody Team team) {
        return teamService.createTeam(team);
    }
    @PatchMapping("/{id}")
    public Team updateTeam(@PathVariable Integer id, @RequestBody Team team) {
        return teamService.updateTeam(id,team);
    }
    @DeleteMapping("/{id}")
    public void  deleteTeam(@PathVariable Integer id) {
        teamService.deleteTeam(id);
    }
    @PostMapping("/{teamId}/employees/{employeeId}")
    public EmployeeTeam addEmployeeToTeam(
            @PathVariable Integer teamId,
            @PathVariable Integer employeeId) {
        return employeeTeamService.addEmployeeToTeam(teamId, employeeId);
    }
}
