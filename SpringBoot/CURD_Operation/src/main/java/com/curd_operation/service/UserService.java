package com.curd_operation.service;

import com.curd_operation.Entity.User;
import com.curd_operation.dto.UserDTO;
import com.curd_operation.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private UserRepository userrepo;

    public UserService(UserRepository userrepo){
        this.userrepo=userrepo;
    }

//    public User addUserFromService(User user){
//
//         return  userrepo.save(user);
//    }

    public UserDTO addUserFromService(UserDTO user){

        return  userrepo.save(user);
    }

    public Optional<UserDTO> getUserFromService(UserDTO user){

             return Optional.of(userrepo.
                     findById(user.getId()).orElseThrow(() -> new RuntimeException("User not found")));

    }
    public Optional<UserDTO>getPerticularUSer(int id){
        return  userrepo.findById(id);
    }

    public void updateUser(int id, String name,String email){
        UserDTO user1=userrepo.findById(id).orElseThrow();
        user1.setId(id);
        user1.setEmail(email);
        user1.setName(name);
        userrepo.save(user1);
    }

}
