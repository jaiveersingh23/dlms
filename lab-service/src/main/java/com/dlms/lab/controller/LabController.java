package com.dlms.lab.controller;

import com.dlms.lab.model.Result;
import com.dlms.lab.repository.ResultRepository;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/lab")
public class LabController {

    @Autowired
    private ResultRepository repo;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @PostMapping
    public Result addResult(@RequestBody Result result) {
        result.setStatus("PENDING");
        return repo.save(result);
    }

    @PostMapping("/{id}/verify")
    public Result verifyResult(@PathVariable String id) {
        Result result = repo.findById(id).orElseThrow();
        result.setStatus("VERIFIED");
        repo.save(result);

        // Emit Event
        Map<String, Object> event = new HashMap<>();
        event.put("resultId", result.getId());
        event.put("testCode", result.getTestCode());
        rabbitTemplate.convertAndSend("dlms.exchange", "", event);

        return result;
    }
}
