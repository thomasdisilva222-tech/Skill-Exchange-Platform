
package com.skillexchange.dto;

import java.util.List;

public class TeacherResponse {

    private Long userId;
    private String name;
    private String bio;
    private String profileImage;
    private List<String> skillsOffered;

    public TeacherResponse() {
    }

    public TeacherResponse(Long userId, String name,
                           String bio, String profileImage,
                           List<String> skillsOffered) {
        this.userId = userId;
        this.name = name;
        this.bio = bio;
        this.profileImage = profileImage;
        this.skillsOffered = skillsOffered;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getProfileImage() {
        return profileImage;
    }

    public void setProfileImage(String profileImage) {
        this.profileImage = profileImage;
    }

    public List<String> getSkillsOffered() {
        return skillsOffered;
    }

    public void setSkillsOffered(List<String> skillsOffered) {
        this.skillsOffered = skillsOffered;
    }
}

