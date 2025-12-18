package com.dlms.report.controller;

import com.dlms.report.service.PdfGeneratorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private PdfGeneratorService pdfGeneratorService;

    @GetMapping("/{taskId}/download")
    public ResponseEntity<byte[]> downloadReport(@PathVariable String taskId) {
        byte[] pdfBytes = pdfGeneratorService.generateReport(taskId);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=report-" + taskId + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
