package com.dlms.catalog.controller;

import com.dlms.catalog.model.Test;
import com.dlms.catalog.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/catalog")
public class CatalogController {

    @Autowired
    private TestRepository testRepository;

    @PostMapping
    public Test createTest(@RequestBody Test test) {
        return testRepository.save(test);
    }

    @GetMapping
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    @GetMapping("/{code}")
    public Test getTest(@PathVariable String code) {
        return testRepository.findByCode(code);
    }
}
