package com.fastfix.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRepository;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfiguration {

    private final JWTFilter jwtFilter;

    public SecurityConfiguration(JWTFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration source = new CorsConfiguration();

        source.setAllowedMethods(List.of("*"));
        source.setAllowedHeaders(List.of("Content-Type","X-XSRF-TOKEN"));
        source.setExposedHeaders(List.of("Set-Cookie"));
        source.setAllowedOrigins(List.of("http://localhost:5173","http://localhost:8081"));
        source.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource corsConfigurationSource = new UrlBasedCorsConfigurationSource();

        corsConfigurationSource.registerCorsConfiguration("/**",source);

        return corsConfigurationSource;
    }


    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception{
        httpSecurity.csrf(csrf -> csrf.csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                        .csrfTokenRequestHandler(new SpaCsrfTokenRequestHandler())).
        sessionManagement(session ->
        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .cors(Customizer.withDefaults())
                .authorizeHttpRequests(request ->
                        request.requestMatchers("/api/auth/login","/api/auth/csrf","/api/auth/logout"
                                ,"/api/auth/verify","/api/auth/resend","/api/auth/forgot-password","/api/auth/reset-password")
                                .permitAll().
                        requestMatchers("/api/start-order/**","/api/complete-order/**").hasAnyRole("ADMIN","TECHNICIAN").
                        requestMatchers("/api/create-order","/reopen-order/**",
                                "/api/close-order/**").hasAnyRole("ADMIN","RECEPTIONIST","MANAGER").
                        requestMatchers("/api/add-material","/api/update-material/**"
                         ,"/api/count-admins","/api/counts-receptionist","/api/counts-managers",
                                "/api/counts-technician","/api/counts-employees","/get-employee/**"
                        ,"/api/soft-delete/order/**","/api/hard-delete/**","/api/material-delivery",
                                "/api/fire-employee/**","/api/count-fired","/api/terminated-employees"
                        ,"/api/recover-employee/**","/api/soft-delete/**","/api/recover-material/**",
                                "/api/deleted-materials","/api/count-deleted").hasAnyRole("ADMIN","MANAGER").
                        requestMatchers("/api/all-orders","/api/accepted-orders","/api/in-progress-orders"
                        , "/api/completed-orders","/api/count-accepted","/api/count-in-progress","/api/count-completed",
                                "/api/count-all","/api/all-materials","/api/count-materials","/api/find-material/**"
                        ,"/api/order/**","/api/soft-deleted","/api/count-soft-deleted","/api/recover-order/**"
                        ,"/api/delivery-material/**","/api/delivery-details/**","/conversation/**",
                                "/api/all-employees","/api/send-message/**","/api/recipient/**").
                                hasAnyRole("ADMIN","RECEPTIONIST","MANAGER","TECHNICIAN").
                        requestMatchers("/api/auth/create-employee","/api/change-employee/**").hasRole("ADMIN").
                        requestMatchers("/api/auth/account-information","/api/auth/account-information/update"
                        ,"/api/count-closed","/api/closed-orders")
                       .hasAnyRole("ADMIN","MANAGER","TECHNICIAN","RECEPTIONIST").anyRequest().authenticated())

                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return httpSecurity.build();
    }
}



