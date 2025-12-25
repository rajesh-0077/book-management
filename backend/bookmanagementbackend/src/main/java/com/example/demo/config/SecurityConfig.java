
package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.http.HttpMethod;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtFilter;
    private final UserDetailsServiceImpl userDetailsServiceImpl;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> cors.configurationSource(request -> {
                var config = new org.springframework.web.cors.CorsConfiguration();
                config.setAllowCredentials(true);
                config.addAllowedOrigin("http://localhost:5173");
                config.addAllowedHeader("*");
                config.addAllowedMethod("*");
                config.addExposedHeader("Authorization");
                return config;
            }))

            .authorizeHttpRequests(auth -> auth

                // =====================================================
                // ⭐ MUST BE FIRST — Order placing, Buy-Now, COD
                // =====================================================

                .requestMatchers(HttpMethod.POST, "/api/orders/place")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                .requestMatchers(HttpMethod.POST, "/api/orders/buy-now/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                .requestMatchers(HttpMethod.PUT, "/api/orders/cod/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                // =====================================================
                // ⭐ Customer Order Views
                // =====================================================

                .requestMatchers(HttpMethod.GET, "/api/orders/my")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                .requestMatchers(HttpMethod.GET, "/api/orders/my/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                .requestMatchers(HttpMethod.GET, "/api/orders/*/items")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                // =====================================================
                // ⭐ Auth, Cart, Orders (General Rule)
                // =====================================================

                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/cart/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                // ⚠ MUST COME AFTER COD — general rule
                .requestMatchers("/api/orders/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                // =====================================================
                // ⭐ Public Image Access
                // =====================================================

                .requestMatchers("/images/**").permitAll()
                .requestMatchers("/uploads/**").permitAll()

                // =====================================================
                // ⭐ Admin Access Rules
                // =====================================================

                .requestMatchers("/api/admin/books").hasRole("ADMIN")
                .requestMatchers("/api/admin/books/**").hasRole("ADMIN")
                .requestMatchers("/api/admin/feedback/**").hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/api/admin/books/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/admin/books/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/admin/books/**").hasRole("ADMIN")
                

                // =====================================================
                // ⭐ Feedback Rules
                // =====================================================

                .requestMatchers("/api/feedback/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/feedback")
                    .hasAnyRole("CUSTOMER", "ADMIN")
                .requestMatchers(HttpMethod.GET, "/api/feedback/all")
                    .hasRole("ADMIN")

                // =====================================================
                // ⭐ Auth
                // =====================================================

                .requestMatchers("/api/auth/forgot-password").permitAll()
                .requestMatchers("/api/auth/reset-password").permitAll()
                .requestMatchers("/auth/signup").permitAll()

                // =====================================================
                // ⭐ Customer Pages
                // =====================================================

                .requestMatchers("/api/customer/**")
                    .hasAnyRole("CUSTOMER", "ADMIN")

                // =====================================================
                // ⭐ Any other request requires authentication
                // =====================================================

                .anyRequest().authenticated()
            )

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
//package com.example.demo.config;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.security.authentication.AuthenticationManager;
//import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
//import org.springframework.security.config.http.SessionCreationPolicy;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.security.web.SecurityFilterChain;
//import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
//import org.springframework.http.HttpMethod;
//
//import lombok.RequiredArgsConstructor;
//
//@Configuration
//@RequiredArgsConstructor
//public class SecurityConfig {
//
//    private final JwtAuthFilter jwtFilter;
//    private final UserDetailsServiceImpl userDetailsServiceImpl;
//
//    @Bean
//    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//
//        http
//            .csrf(AbstractHttpConfigurer::disable)
//            .cors(cors -> cors.configurationSource(request -> {
//                var config = new org.springframework.web.cors.CorsConfiguration();
//                config.setAllowCredentials(true);
//                config.addAllowedOrigin("http://localhost:5173");
//                config.addAllowedHeader("*");
//                config.addAllowedMethod("*");
//                config.addExposedHeader("Authorization");
//                return config;
//            }))
//
//            .authorizeHttpRequests(auth -> auth
//
//                // =====================================================
//                // ⭐ MUST BE FIRST — Order placing, Buy-Now, COD
//                // =====================================================
//
//                .requestMatchers(HttpMethod.POST, "/api/orders/place")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                .requestMatchers(HttpMethod.POST, "/api/orders/buy-now/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                .requestMatchers(HttpMethod.PUT, "/api/orders/cod/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                // =====================================================
//                // ⭐ Customer Order Views
//                // =====================================================
//
//                .requestMatchers(HttpMethod.GET, "/api/orders/my")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                .requestMatchers(HttpMethod.GET, "/api/orders/my/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                .requestMatchers(HttpMethod.GET, "/api/orders/*/items")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                // =====================================================
//                // ⭐ BOOK BROWSING (Customer)
//                // =====================================================
//
//                // Allow list of all books
//                .requestMatchers(HttpMethod.GET, "/api/customer/books")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                // Allow viewing single book by ID
//                .requestMatchers(HttpMethod.GET, "/api/customer/books/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//                    
//
//                // =====================================================
//                // ⭐ Auth, Cart, Orders (General Rule)
//                // =====================================================
//
//                .requestMatchers("/api/auth/**").permitAll()
//                .requestMatchers("/api/cart/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                .requestMatchers("/api/orders/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                // =====================================================
//                // ⭐ Public Image Access
//                // =====================================================
//
//                .requestMatchers("/images/**").permitAll()
//                .requestMatchers("/uploads/**").permitAll()
//
//                // =====================================================
//                // ⭐ Admin Access Rules
//                // =====================================================
//
//                .requestMatchers("/api/admin/books").hasRole("ADMIN")
//                .requestMatchers("/api/admin/books/**").hasRole("ADMIN")
//                .requestMatchers("/api/admin/feedback/**").hasRole("ADMIN")
//
//                .requestMatchers(HttpMethod.DELETE, "/api/admin/books/**").hasRole("ADMIN")
//                .requestMatchers(HttpMethod.PUT, "/api/admin/books/**").hasRole("ADMIN")
//                .requestMatchers(HttpMethod.POST, "/api/admin/books/**").hasRole("ADMIN")
//
//                // =====================================================
//                // ⭐ Feedback Rules
//                // =====================================================
//
//                .requestMatchers("/api/feedback/**").permitAll()
//                .requestMatchers(HttpMethod.POST, "/api/feedback")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//                .requestMatchers(HttpMethod.GET, "/api/feedback/all")
//                    .hasRole("ADMIN")
//
//                // =====================================================
//                // ⭐ Auth
//                // =====================================================
//
//                .requestMatchers("/api/auth/forgot-password").permitAll()
//                .requestMatchers("/api/auth/reset-password").permitAll()
//                .requestMatchers("/auth/signup").permitAll()
//
//                // =====================================================
//                // ⭐ Customer APIs
//                // =====================================================
//
//                .requestMatchers("/api/customer/**")
//                    .hasAnyRole("CUSTOMER", "ADMIN")
//
//                // =====================================================
//                // ⭐ Any other request requires login
//                // =====================================================
//
//                .anyRequest().authenticated()
//            )
//
//            .sessionManagement(session ->
//                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
//            )
//
//            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
//
//        return http.build();
//    }
//
//    @Bean
//    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
//        return config.getAuthenticationManager();
//    }
//
//    @Bean
//    public PasswordEncoder passwordEncoder() {
//        return new BCryptPasswordEncoder();
//    }
//}
