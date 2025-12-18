package com.dlms.sample.controller;

import com.dlms.sample.model.Sample;
import com.dlms.sample.repository.SampleRepository;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/samples")
public class SampleController {

    @Autowired
    private SampleRepository repo;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @PostMapping
    public Sample collect(@RequestBody Sample sample) {
        sample.setBarcode(UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        sample.setStatus("COLLECTED");
        Sample saved = repo.save(sample);

        // Emit
        Map<String, Object> event = new HashMap<>();
        event.put("sampleId", saved.getId());
        event.put("barcode", saved.getBarcode());
        rabbitTemplate.convertAndSend("dlms.exchange", "", event);

        return saved;
    }
}
