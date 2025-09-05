package com.unalsrmr.service;

import com.unalsrmr.entity.Employee;
import com.unalsrmr.entity.EmployeeTeam;
import com.unalsrmr.entity.Team;
import com.unalsrmr.repository.IEmployeeRepository;
import com.unalsrmr.repository.IEmployeeTeamRepository;
import com.unalsrmr.repository.ITeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeTeamService {
    private final IEmployeeTeamRepository employeeTeamRepository;
    private final ITeamRepository teamRepository;
    private final IEmployeeRepository employeeRepository;
    @Autowired
    public EmployeeTeamService(IEmployeeTeamRepository employeeTeamRepository, ITeamRepository teamRepository, IEmployeeRepository employeeRepository) {
        this.employeeTeamRepository = employeeTeamRepository;
        this.teamRepository = teamRepository;
        this.employeeRepository = employeeRepository;
    }
    public List<EmployeeTeam> getAllEmployeeTeams() {
        return employeeTeamRepository.findAll();
    }
    public EmployeeTeam getEmployeById(Integer id){
        Optional<EmployeeTeam> employeeTeam = employeeTeamRepository.findById(id);
        return employeeTeam.orElse(null);
    }
    public EmployeeTeam addEmployeeTeam(EmployeeTeam employeeTeam) {
        return employeeTeamRepository.save(employeeTeam);
    }
    public EmployeeTeam updateEmployeeTeam(Integer id,EmployeeTeam employeeTeam) {
        Optional<EmployeeTeam> employeeTeamOptional = employeeTeamRepository.findById(id);
        if(employeeTeamOptional.isPresent()) {
            if(employeeTeam.getEmployee()!=null) {
                employeeTeamOptional.get().setEmployee(employeeTeam.getEmployee());
            }
            if(employeeTeam.getTeam()!=null) {
                employeeTeamOptional.get().setTeam(employeeTeam.getTeam());
            }
            if (employeeTeam.getStartDate() != null) {
                employeeTeamOptional.get().setStartDate(employeeTeam.getStartDate());
            }
            if(employeeTeam.getEndDate() != null) {
                employeeTeamOptional.get().setEndDate(employeeTeam.getEndDate());
            }
            if (employeeTeam.getActive()!=null) {
                employeeTeamOptional.get().setActive(employeeTeam.getActive());
            }
            if (employeeTeam.getRole()!=null) {
                employeeTeamOptional.get().setRole(employeeTeam.getRole());
            }
            return employeeTeamRepository.save(employeeTeamOptional.get());
        }
        return null;
    }

    public EmployeeTeam addEmployeeToTeam(Integer teamId, Integer employeeId) {
        Team team = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Team not found"));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        EmployeeTeam employeeTeam = new EmployeeTeam();
        employeeTeam.setTeam(team);
        employeeTeam.setEmployee(employee);
        employeeTeam.setActive(true);
        employeeTeam.setStartDate(LocalDate.now());

        return employeeTeamRepository.save(employeeTeam);
    }

    public void InactiveEmployeeFromTeam(Integer employeeTeamId) {
        EmployeeTeam et = employeeTeamRepository.findById(employeeTeamId)
                .orElseThrow(() -> new RuntimeException("EmployeeTeam not found"));

        et.setActive(false);
        et.setEndDate(LocalDate.now());
        employeeTeamRepository.save(et);
    }

    public void removeEmployeeFromTeam(Integer id) {
        EmployeeTeam et = employeeTeamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("EmployeeTeam not found"));
        employeeTeamRepository.delete(et);
    }
}
