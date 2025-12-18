package com.dlms.report.client;

import com.dlms.report.dto.LabTaskDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "lab-service")
public interface LabClient {
    @GetMapping("/api/lab/tasks/{id}")
    LabTaskDTO getTask(@PathVariable("id") String id);
}
