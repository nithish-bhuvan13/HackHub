package com.nithishbhuvan.HackHub.Repository;

import com.nithishbhuvan.HackHub.entity.User;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository <User, Long> {


    boolean existsByEmail(String email);

    //Finds only 1 mail
    Optional<User> findByEmail(String email);


}
