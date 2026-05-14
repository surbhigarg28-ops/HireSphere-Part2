package com.example.demo.dto;

public class AuthResponse {
	
    private String token;
    private String id;
    private String name;
    private String email;
    private String role;
    private boolean profileComplete;

    public AuthResponse(String token, String id, String name, String email, String role, boolean profileComplete) {
        this.token = token; this.id = id; this.name = name;
        this.email = email; this.role = role; this.profileComplete = profileComplete;
    }
    public String getToken() {
    	return token;
    }
    public String getId() {
    	return id; 
    }
    public String getName() {
    	return name; 
    }
    public String getEmail() {
    	return email; 
    }
    public String getRole() {
    	return role; 
    }
    public boolean isProfileComplete() {
    	return profileComplete; 
    }
}