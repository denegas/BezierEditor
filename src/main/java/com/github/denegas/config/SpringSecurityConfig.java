package com.github.denegas.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@ComponentScan("com.github.denegas.security")
public class SpringSecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.POST, "/histories/**").authenticated()
                        .requestMatchers(HttpMethod.DELETE, "/histories/**").authenticated()
                        .requestMatchers(HttpMethod.GET, "/users/me/histories/**").authenticated()
                        .requestMatchers(HttpMethod.DELETE, "/users/me").authenticated()
                        .requestMatchers(HttpMethod.PATCH, "/users/me").authenticated()

                        .requestMatchers(HttpMethod.POST, "/auth/**").permitAll()

                        .anyRequest().permitAll())

                .formLogin(form -> form.disable())
                .logout(logout -> logout.permitAll()
                        .logoutSuccessHandler(((request, response, authentication) ->
                        {
                            response.setStatus(HttpServletResponse.SC_OK);
                            response.getWriter().write("successful logout");
                        })))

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
    @Bean
    public AuthenticationManager authenticationManager( UserDetailsService userDetailsService) {
        DaoAuthenticationProvider auth = new DaoAuthenticationProvider(userDetailsService);
        auth.setPasswordEncoder(passwordEncoder());

        return new ProviderManager(auth);
    }
    @Bean
    public HttpSessionSecurityContextRepository httpSessionSecurityContextRepository(){
        return new HttpSessionSecurityContextRepository();
    }
}
