package com.dlms.lab.controller;

import com.dlms.lab.model.LabTask;
import com.dlms.lab.repository.LabTaskRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.Arrays;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

public class LabTaskControllerTest {

    private MockMvc mockMvc;

    @Mock
    private LabTaskRepository labTaskRepository;

    @InjectMocks
    private LabTaskController labTaskController;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
        mockMvc = MockMvcBuilders.standaloneSetup(labTaskController).build();
    }

    @Test
    public void testCreateTask() throws Exception {
        LabTask task = new LabTask();
        task.setPatientName("John Doe");
        task.setStatus("PENDING");

        // Mock repository save (return the same task but with ID)
        when(labTaskRepository.save(any(LabTask.class))).thenAnswer(i -> {
            LabTask t = (LabTask) i.getArguments()[0];
            t.setId("123");
            return t;
        });

        String json = "{\"patientName\": \"John Doe\"}";

        mockMvc.perform(post("/api/lab/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("123"))
                .andExpect(jsonPath("$.status").value("PENDING"));

        verify(labTaskRepository, times(1)).save(any(LabTask.class));
    }

    @Test
    public void testGetAllTasks() throws Exception {
        LabTask t1 = new LabTask();
        t1.setId("1");
        t1.setPatientName("A");

        LabTask t2 = new LabTask();
        t2.setId("2");
        t2.setPatientName("B");

        when(labTaskRepository.findAll()).thenReturn(Arrays.asList(t1, t2));

        mockMvc.perform(get("/api/lab/tasks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("1"))
                .andExpect(jsonPath("$[1].id").value("2"));
    }

    @Test
    public void testDeleteTask() throws Exception {
        String taskId = "1";
        when(labTaskRepository.existsById(taskId)).thenReturn(true);
        doNothing().when(labTaskRepository).deleteById(taskId);

        mockMvc.perform(delete("/api/lab/tasks/{id}", taskId))
                .andExpect(status().isNoContent());

        verify(labTaskRepository, times(1)).deleteById(taskId);
    }
}
