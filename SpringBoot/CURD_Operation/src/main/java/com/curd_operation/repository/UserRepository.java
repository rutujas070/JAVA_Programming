package com.curd_operation.repository;

import com.curd_operation.Entity.User;
import com.curd_operation.dto.UserDTO;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserDTO,Integer> {

}
