package com.unalsrmr.service;

import com.unalsrmr.entity.Employee;
import com.unalsrmr.entity.EmployeeTeam;
import com.unalsrmr.entity.Team;

import com.unalsrmr.repository.IEmployeeRepository;
import com.unalsrmr.repository.IEmployeeTeamRepository;
import com.unalsrmr.repository.ITeamRepository;
import jakarta.persistence.Table;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class TeamService {
    public final ITeamRepository iTeamRepository;
    public final IEmployeeTeamRepository employeeTeamRepository;
    public final IEmployeeRepository employeeRepository;
    @Autowired
    public TeamService(ITeamRepository iTeamRepository, IEmployeeTeamRepository employeeTeamRepository, IEmployeeRepository employeeRepository) {
        this.iTeamRepository = iTeamRepository;
        this.employeeTeamRepository = employeeTeamRepository;

        this.employeeRepository = employeeRepository;
    }
    public List<Team> getAllTeam() {
        return iTeamRepository.findAll();
    }
    public Team getById(Integer id) {
        Optional<Team> team = iTeamRepository.findById(id);
        return team.orElse(null);
    }
    public Team createTeam(Team team) {
        return iTeamRepository.save(team);
    }
    public Team updateTeam(Integer id,Team team) {
        Team existingTeam = iTeamRepository.findById(id).orElseThrow(()->new RuntimeException("Team not found"));
        if(team.getName()!=null) {
            existingTeam.setName(team.getName());
        }

        return iTeamRepository.save(existingTeam);
    }
    @Transactional
    public void deleteTeam(Integer id) {
        Team  team = iTeamRepository.findById(id).orElseThrow(()->new RuntimeException("Team not found"));
        employeeTeamRepository.deleteByTeamId(id);
        if (team.getEmployees() != null) {
            employeeTeamRepository.deleteByTeamId(id);
            team.getEmployees().clear();
            iTeamRepository.delete(team);
        }
    }
}
