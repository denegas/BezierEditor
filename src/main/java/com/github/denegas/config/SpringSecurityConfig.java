package com.github.denegas.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@ComponentScan("com.github.denegas.security")
public class SpringSecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/users/*/histories/**").authenticated()
                        .requestMatchers(HttpMethod.DELETE, "/histories/**").authenticated()
                        .requestMatchers(HttpMethod.DELETE, "/users/**").authenticated()
                        .requestMatchers(HttpMethod.PATCH, "/users/**").authenticated()
                        .requestMatchers(HttpMethod.POST, "/users/**").authenticated()

                        .anyRequest().permitAll())

                .formLogin(form ->
                        form.failureHandler(((request, response, exception) -> {
                                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                                    response.getWriter().write("invalid credentials");
                                }))
                                .successHandler((request, response, authentication) ->
                                {
                                    response.setStatus(HttpServletResponse.SC_OK);
                                    response.getWriter().write("successful login");
                                })
                                .permitAll())


                .logout(logout -> logout.permitAll())

                .exceptionHandling(ex -> {
                    ex
                            .authenticationEntryPoint(((request, response, authException) ->
                            {
                                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                                response.getWriter().write("must be authorized");
                            }));
                    ex.accessDeniedHandler(((request, response, accessDeniedException) ->
                    {
                        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                        response.getWriter().write("no rules for that action");
                    }));
                })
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
