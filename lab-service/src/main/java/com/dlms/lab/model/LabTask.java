package com.dlms.lab.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Document(collection = "lab_tasks")
public class LabTask {
    @Id
    private String id;

    private String patientName;
    private int patientAge;
    private String patientGender;
    private String contactNumber;

    private List<String> testCodes;
    private String status; // PENDING, SAMPLE_COLLECTED, PROCESSING, COMPLETED
    private LocalDateTime createdDate;

    private Map<String, Map<String, String>> results; // testCode -> { param -> value }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public int getPatientAge() {
        return patientAge;
    }

    public void setPatientAge(int patientAge) {
        this.patientAge = patientAge;
    }

    public String getPatientGender() {
        return patientGender;
    }

    public void setPatientGender(String patientGender) {
        this.patientGender = patientGender;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public List<String> getTestCodes() {
        return testCodes;
    }

    public void setTestCodes(List<String> testCodes) {
        this.testCodes = testCodes;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedDate() {
        return createdDate;
    }

    public void setCreatedDate(LocalDateTime createdDate) {
        this.createdDate = createdDate;
    }

    public Map<String, Map<String, String>> getResults() {
        return results;
    }

    public void setResults(Map<String, Map<String, String>> results) {
        this.results = results;
    }
}
