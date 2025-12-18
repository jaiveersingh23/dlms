package com.dlms.catalog.repository;

import com.dlms.catalog.model.Test;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TestRepository extends MongoRepository<Test, String> {
    Test findByCode(String code);
}
