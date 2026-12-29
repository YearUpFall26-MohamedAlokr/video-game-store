package org.yearup.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.yearup.models.Profile;
import org.yearup.models.User;
import org.yearup.service.ProfileService;
import org.yearup.service.UserService;

import java.security.Principal;

@RestController
@RequestMapping("profile")
@CrossOrigin
public class ProfileController {
    private final ProfileService profileService;
    private final UserService userService;

    public ProfileController(ProfileService profileService, UserService userService) {
        this.profileService = profileService;
        this.userService = userService;
    }
    @GetMapping
    public Profile getUser(Principal principal){
        String username = principal.getName();
        User user=userService.getByUserName(username);
        int userId = user.getId();
        return profileService.getByUserId(userId);
    }
    @PutMapping
    public ResponseEntity<Profile> updateProfile(@RequestBody Profile newProfile, Principal principal){
        String username = principal.getName();
        User user=userService.getByUserName(username);
        int userId = user.getId();
        Profile profile = profileService.update(userId,newProfile);
        return ResponseEntity.ok(profile);

    }
}
