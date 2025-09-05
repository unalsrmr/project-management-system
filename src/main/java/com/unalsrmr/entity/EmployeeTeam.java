package com.unalsrmr.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeTeam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @ManyToOne
    @JoinColumn(name = "employee_id")
    @JsonIgnoreProperties("teams")
    private Employee employee;
    @ManyToOne
    @JoinColumn(name = "team_id")
    @JsonIgnoreProperties("employees")
    private Team team;
    private String role;
    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean active;
}
