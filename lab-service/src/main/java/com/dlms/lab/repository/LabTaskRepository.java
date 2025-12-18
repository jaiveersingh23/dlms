package com.dlms.lab.repository;

import com.dlms.lab.model.LabTask;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LabTaskRepository extends MongoRepository<LabTask, String> {
    List<LabTask> findByStatus(String status);
}
