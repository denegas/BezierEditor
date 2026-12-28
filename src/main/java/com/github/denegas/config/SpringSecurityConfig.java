package com.github.denegas.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
@ComponentScan("com.github.denegas.security")
public class SpringSecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.DELETE, "/users/**").authenticated()
                        .requestMatchers(HttpMethod.PATCH, "/users/**").authenticated()
                        .requestMatchers(HttpMethod.POST, "/users/**").authenticated()
                        .requestMatchers(HttpMethod.POST, "/users/*/histories/**").authenticated()
                        .requestMatchers(HttpMethod.DELETE, "/histories/**").authenticated()

                        .anyRequest().permitAll())
                .formLogin(form -> form.permitAll())
               .logout(logout -> logout.permitAll())
                .csrf(csrf -> csrf.disable())
        ;

        return http.build();
    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        // Parameter 12 is the bcrypt work factor, meaning 2^12 iterations
        return new BCryptPasswordEncoder(12);
    }
}
