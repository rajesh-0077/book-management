//package com.example.demo.model;
//
//import jakarta.persistence.*;
//
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//@Entity
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//@Table(name = "users")
//public class User {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "user_seq")
//    @SequenceGenerator(name = "user_seq", sequenceName = "user_seq", allocationSize = 1)
//    private Long id;
//
//    @Column(unique = true)
//    private String username;
//
//    private String password;
//
//    private String email;
//
//
//    @Enumerated(EnumType.STRING)
//    private Role role;
//}

//above is correct 

//
//package com.example.demo.model;
//
//import jakarta.persistence.*;
//import jakarta.validation.constraints.Email;
//import jakarta.validation.constraints.Size;
//
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.time.LocalDateTime;
//
//@Entity
//@Data
//@NoArgsConstructor
//@AllArgsConstructor
//@Table(name = "users")
//public class User {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "user_seq")
//    @SequenceGenerator(name = "user_seq", sequenceName = "user_seq", allocationSize = 1)
//    private Long id;
//
//    @Column(unique = true)
//    private String username;
//
////    @Size(min = 6, max = 16, message = "Password must be 6–16 characters long")
////    private String password;
//    @Size(min = 6, max = 16, message = "Password must be 6–16 characters long")
//    private String password;
//
//
//    @Email(message = "Invalid email format")
//    @Column(unique = true)
//    private String email;
//
//    // For Forgot Password
//    private String resetToken;
//    private LocalDateTime resetTokenExpiry;
//
//    @Enumerated(EnumType.STRING)
//    private Role role;
//}
package com.example.demo.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "user_seq")
    @SequenceGenerator(name = "user_seq", sequenceName = "user_seq", allocationSize = 1)
    private Long id;

    @Column(unique = true)
    private String username;

    // Store hashed password (bcrypt = 60 chars)
    @Column(length = 60)
    private String password;

    @Email(message = "Invalid email format")
    @Column(unique = true)
    private String email;

    // For Forgot Password
    private String resetToken;
    private LocalDateTime resetTokenExpiry;

    @Enumerated(EnumType.STRING)
    private Role role;
}
