package com.dlms.patient.controller;

import com.dlms.patient.model.Patient;
import com.dlms.patient.repository.PatientRepository;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/patients")
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    @GetMapping("/me/{userId}")
    public Patient getProfile(@PathVariable String userId) {
        return patientRepository.findByUserId(userId).orElseThrow();
    }

    @PostMapping
    public Patient updateProfile(@RequestBody Patient patient) {
        // Logic to update if exists
        Optional<Patient> existing = patientRepository.findByUserId(patient.getUserId());
        if (existing.isPresent()) {
            Patient p = existing.get();
            p.setAddress(patient.getAddress());
            p.setPhone(patient.getPhone());
            return patientRepository.save(p);
        }
        return patientRepository.save(patient);
    }

    // RabbitMQ Listener for Auth Events
    @RabbitListener(queues = "patient_queue")
    public void handleUserRegistered(Map<String, Object> event) {
        System.out.println("Received User Registered Event: " + event);
        String userId = (String) event.get("userId");
        String role = (String) event.get("role");

        if ("PATIENT".equals(role)) {
            Patient p = new Patient();
            p.setUserId(userId);
            p.setName((String) event.get("firstName") + " " + (String) event.get("lastName"));
            patientRepository.save(p);
        }
    }
}
