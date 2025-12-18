package com.dlms.appointment.controller;

import com.dlms.appointment.model.Appointment;
import com.dlms.appointment.repository.AppointmentRepository;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository repo;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @PostMapping
    public Appointment book(@RequestBody Appointment appt) {
        Appointment saved = repo.save(appt);

        // Publish Event
        Map<String, Object> event = new HashMap<>();
        event.put("appointmentId", saved.getId());
        event.put("patientId", saved.getPatientId());
        event.put("testCode", saved.getTestCode());
        event.put("datetime", saved.getDatetime());

        rabbitTemplate.convertAndSend("dlms.exchange", "", event);

        return saved;
    }
}
