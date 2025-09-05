package com.unalsrmr.repository;

import com.unalsrmr.entity.EmployeeTeam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IEmployeeTeamRepository extends JpaRepository<EmployeeTeam, Integer> {
    void deleteByEmployeeId(Integer id);
    void deleteByTeamId(Integer id);
}
