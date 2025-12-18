package com.dlms.patient.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.FanoutExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitConfig {

    @Bean
    public Queue patientQueue() {
        return new Queue("patient_queue");
    }

    @Bean
    public FanoutExchange exchange() {
        return new FanoutExchange("dlms.exchange");
    }

    @Bean
    public Binding binding(Queue patientQueue, FanoutExchange exchange) {
        return BindingBuilder.bind(patientQueue).to(exchange);
    }
}
