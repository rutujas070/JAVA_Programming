package com.curd_operation.controller;

import com.curd_operation.Entity.User;
import com.curd_operation.dto.UserDTO;
import com.curd_operation.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/user")
public class UserController {

    private UserService userservice;

    public UserController(UserService userservice){
        this.userservice=userservice;
    }

//    @PostMapping("/signin")
//    private User addUser(@RequestBody User user){
//        return userservice.addUserFromService(user);
//    }

    @PostMapping("/signin")
    private UserDTO addUser(@RequestBody UserDTO user){
        return userservice.addUserFromService(user);
    }

    @PostMapping("/login")
    private Optional<UserDTO> getUser(@RequestBody UserDTO user){
         return userservice.getUserFromService(user);
    }
    @GetMapping("/getUser/{id}")
    private Optional<UserDTO> getOneUSer(@PathVariable int id){
        return userservice.getPerticularUSer(id);
    }

    @PutMapping("/update/{u_id}")
    private String userUpdated(
            @PathVariable int u_id,
            @RequestParam String u_name,
            @RequestParam String u_email,
            @RequestParam String u_pass

    ){
        userservice.updateUser(u_id,u_name,u_email);
        return "Success";
    }

}
