package com.unalsrmr.starter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;


@EntityScan(basePackages = {"com.unalsrmr"})
@ComponentScan(basePackages = {"com.unalsrmr"})
@EnableJpaRepositories(basePackages = {"com.unalsrmr"})
@SpringBootApplication
public class JavaProjectApplication {
    public static void main(String[] args) {
        SpringApplication.run(JavaProjectApplication.class, args);
    }

}
