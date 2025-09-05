package com.unalsrmr.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String title;
    private String description;
    private Boolean status;
    private LocalDate deadline;
    @ManyToMany(mappedBy = "projects",cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JsonIgnoreProperties("projects")
    private List<Employee> employees = new ArrayList<>();
}
