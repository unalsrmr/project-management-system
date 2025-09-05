package com.unalsrmr.controller;

import com.unalsrmr.dto.DtoEmployee;
import com.unalsrmr.entity.Employee;
import com.unalsrmr.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
    private final EmployeeService employeeService;
    @Autowired//Dependency injection of EmployeeService
    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }
    @GetMapping()//GET all employees
    public List<DtoEmployee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }
    @GetMapping("/{id}")//GET single employee by ID
    public DtoEmployee getEmployee(@PathVariable Integer id) {
        return employeeService.getEmployeeById(id);
    }
    @DeleteMapping("/{id}")//DELETE remove employee by ID
    public Employee deleteEmployee(@PathVariable Integer id) {
        return employeeService.deleteEmployee(id);
    }
    @PatchMapping("/{id}")//PATCH update employee data
    public Employee updateEmployee(@PathVariable Integer id, @RequestBody Employee employee) {
        return  employeeService.updateEmployee(id, employee);
    }
    @PostMapping()
    public Employee addEmployee(@RequestBody Employee employee) {
        return employeeService.addEmployee(employee);
    }
}
