package com.dlms.catalog.config; // DO NOT CHANGE: Maven expects this package structure. If IDE complains, reload Maven project.

import com.dlms.catalog.model.Test;
import com.dlms.catalog.repository.TestRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(TestRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                Test t1 = new Test();
                t1.setCode("CBC");
                t1.setName("Complete Blood Count");
                t1.setPrice(50.0);
                t1.setTat("24h");
                t1.setSpecimenType("Blood");

                Test t2 = new Test();
                t2.setCode("LIPID");
                t2.setName("Lipid Profile");
                t2.setPrice(75.0);
                t2.setTat("24h");
                t2.setSpecimenType("Blood");

                Test t3 = new Test();
                t3.setCode("TSH");
                t3.setName("Thyroid Stimulating Hormone");
                t3.setPrice(40.0);
                t3.setTat("12h");
                t3.setSpecimenType("Serum");

                Test t4 = new Test();
                t4.setCode("VITD");
                t4.setName("Vitamin D Total");
                t4.setPrice(90.0);
                t4.setTat("48h");
                t4.setSpecimenType("Serum");

                Test t5 = new Test();
                t5.setCode("BSL-F");
                t5.setName("Blood Sugar Fasting");
                t5.setPrice(20.0);
                t5.setTat("4h");
                t5.setSpecimenType("Fluoride Plasma");

                repository.saveAll(Arrays.asList(t1, t2, t3, t4, t5));
                System.out.println("Catalog Data Seeded!");
            }
        };
    }
}
