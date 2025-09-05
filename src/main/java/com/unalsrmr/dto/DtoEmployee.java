package com.unalsrmr.dto;

import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DtoEmployee {
    @Id
    private Integer id;
    private String name;
    private String email;
    private String position;
    private String role;
}
