package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserAddress {

	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "addr_seq")
	@SequenceGenerator(name = "addr_seq", sequenceName = "user_address_seq", allocationSize = 1)
	private Long id;


    @OneToOne
    private User user;

    private String name;
    private String phone;
    private String address;
    private String city;
    private String pincode;
}
