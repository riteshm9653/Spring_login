package com.example.Task.service;

import com.example.Task.model.User;
import com.example.Task.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public void saveUser(String name, String username, String password) {
        User user = User.builder()
                .name(name)
                .username(username)
                .password(encoder.encode(password))
                .build();
        repo.save(user);
    }

    public boolean validateUser(String username, String password) {
        Optional<User> u = repo.findByUsername(username);

        if (u.isEmpty())
            return false;

        return encoder.matches(password, u.get().getPassword());
    }

}
