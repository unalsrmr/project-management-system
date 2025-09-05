package com.unalsrmr.security;

import com.unalsrmr.util.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final EmployeeDetailsService employeeDetailsService;

    public SecurityConfig(EmployeeDetailsService employeeDetailsService) {
        this.employeeDetailsService = employeeDetailsService;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthenticationFilter jwtAuthFilter) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .authorizeHttpRequests(configurer -> configurer
                        // Login endpoint - herkese açık
                        .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()

                                .requestMatchers(HttpMethod.POST, "/api/teams/**").hasAnyRole("TEAM_LEADER","ADMIN")
                                .requestMatchers(HttpMethod.PUT, "/api/teams/**").hasAnyRole("TEAM_LEADER","ADMIN")
                                .requestMatchers(HttpMethod.PATCH, "/api/teams/**").hasAnyRole("TEAM_LEADER","ADMIN")
                                .requestMatchers(HttpMethod.DELETE, "/api/teams/**").hasAnyRole("TEAM_LEADER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/teams/**").hasAnyRole("TEAM_LEADER", "PROJECT_MANAGER", "EMPLOYEE_MANAGER","USER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/teams").hasAnyRole("TEAM_LEADER", "PROJECT_MANAGER", "EMPLOYEE_MANAGER","USER","ADMIN")

                                .requestMatchers(HttpMethod.POST, "/api/project/**").hasAnyRole("PROJECT_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.PUT, "/api/project/**").hasAnyRole("PROJECT_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.PATCH, "/api/project/**").hasAnyRole("PROJECT_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.DELETE, "/api/project/**").hasAnyRole("PROJECT_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/project/**").hasAnyRole("PROJECT_MANAGER", "TEAM_LEADER", "EMPLOYEE_MANAGER","USER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/project").hasAnyRole("PROJECT_MANAGER", "TEAM_LEADER", "EMPLOYEE_MANAGER","USER","ADMIN")

                                .requestMatchers(HttpMethod.POST, "/api/employees/**").hasAnyRole("EMPLOYEE_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.PUT, "/api/employees/**").hasAnyRole("EMPLOYEE_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.PATCH, "/api/employees/**").hasAnyRole("EMPLOYEE_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.DELETE, "/api/employees/**").hasAnyRole("EMPLOYEE_MANAGER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/employees/**").hasAnyRole("EMPLOYEE_MANAGER", "TEAM_LEADER", "PROJECT_MANAGER","USER","ADMIN")
                                .requestMatchers(HttpMethod.GET, "/api/employees").hasAnyRole("EMPLOYEE_MANAGER", "TEAM_LEADER", "PROJECT_MANAGER","USER","ADMIN")
                                .requestMatchers(HttpMethod.PATCH,"/api/employeeTeam/**").hasAnyRole("TEAM_LEADER","ADMIN")
                                .requestMatchers(HttpMethod.DELETE,"/api/employeeTeam/**").hasAnyRole("TEAM_LEADER","ADMIN")

                        .anyRequest().authenticated()
                )
                .userDetailsService(employeeDetailsService);

        http.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }
}