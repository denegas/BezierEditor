package com.github.denegas.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class SpringSecurityConfiguration {

    @Bean
    public PasswordEncoder passwordEncoder() {
        // Parameter 12 is the bcrypt work factor, meaning 2^12 iterations
        return new BCryptPasswordEncoder(12);
    }
}
