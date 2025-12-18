package com.dlms.lab.controller;

import com.dlms.lab.model.LabTask;
import com.dlms.lab.repository.LabTaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/lab/tasks")
public class LabTaskController {

    @Autowired
    private LabTaskRepository labTaskRepository;

    @PostMapping
    public LabTask createTask(@RequestBody LabTask task) {
        task.setCreatedDate(LocalDateTime.now());
        task.setStatus("PENDING"); // Initial status
        return labTaskRepository.save(task);
    }

    @GetMapping
    public List<LabTask> getAllTasks() {
        return labTaskRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LabTask> getTask(@PathVariable String id) {
        return labTaskRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LabTask> updateStatus(@PathVariable String id, @RequestParam String status) {
        return labTaskRepository.findById(id)
                .map(task -> {
                    task.setStatus(status);
                    return ResponseEntity.ok(labTaskRepository.save(task));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/results")
    public ResponseEntity<LabTask> updateResults(@PathVariable String id,
            @RequestBody Map<String, Map<String, String>> results) {
        return labTaskRepository.findById(id)
                .map(task -> {
                    task.setResults(results);
                    // Automatically move to COMPLETED if results are entered? Optional.
                    // Let's keep status update manual or separate.
                    return ResponseEntity.ok(labTaskRepository.save(task));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable String id) {
        if (labTaskRepository.existsById(id)) {
            labTaskRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
