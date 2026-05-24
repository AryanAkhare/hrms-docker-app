
package com.sanjit.hrms.controller;

import com.sanjit.hrms.entity.Employee;
import com.sanjit.hrms.repository.EmployeeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeRepository repository;

    public EmployeeController(EmployeeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Employee> getAllEmployees(){
        return repository.findAll();
    }

    @PostMapping
    public Employee saveEmployee(@RequestBody Employee employee){
        return repository.save(employee);
    }
}
