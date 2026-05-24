package com.sanjit.hrms.config;

import com.sanjit.hrms.entity.Employee;
import com.sanjit.hrms.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedEmployees(EmployeeRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }

            Employee employee1 = new Employee();
            employee1.setName("John Doe");
            employee1.setDepartment("HR");
            employee1.setEmail("john.doe@example.com");

            Employee employee2 = new Employee();
            employee2.setName("Jane Smith");
            employee2.setDepartment("IT");
            employee2.setEmail("jane.smith@example.com");

            repository.save(employee1);
            repository.save(employee2);
        };
    }
}
