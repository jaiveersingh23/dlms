package com.dlms.report.client;

import com.dlms.report.dto.TestDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "catalog-service")
public interface CatalogClient {
    @GetMapping("/catalog/{code}")
    TestDTO getTestByCode(@PathVariable("code") String code);
}
