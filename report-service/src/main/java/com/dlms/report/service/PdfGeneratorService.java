package com.dlms.report.service;

import com.dlms.report.client.CatalogClient;
import com.dlms.report.client.LabClient;
import com.dlms.report.dto.LabTaskDTO;
import com.dlms.report.dto.TestDTO;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.Map;

@Service
public class PdfGeneratorService {

    @Autowired
    private LabClient labClient;

    @Autowired
    private CatalogClient catalogClient;

    public byte[] generateReport(String taskId) {
        LabTaskDTO task = labClient.getTask(taskId);
        if (task == null) {
            throw new RuntimeException("Task not found");
        }

        Document document = new Document(PageSize.A4);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Meta Data
            document.addTitle("Lab Report - " + task.getPatientName());

            // Header
            Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
            Paragraph title = new Paragraph("Diagnostic Lab Report", headerFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph(" "));

            // Patient Info
            PdfPTable patientTable = new PdfPTable(2);
            patientTable.setWidthPercentage(100);
            patientTable.addCell(getCell("Patient Name: " + task.getPatientName(), PdfPCell.NO_BORDER));
            patientTable.addCell(getCell("Date: " + task.getCreatedDate().toLocalDate(), PdfPCell.NO_BORDER));
            patientTable.addCell(getCell("Age/Gender: " + task.getPatientAge() + " / " + task.getPatientGender(),
                    PdfPCell.NO_BORDER));
            patientTable.addCell(getCell("Ref No: " + task.getId(), PdfPCell.NO_BORDER));
            document.add(patientTable);
            document.add(new Paragraph(" "));

            // Results Table
            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);
            table.setWidths(new float[] { 3, 2, 2, 2 });

            // Table Headers
            table.addCell(getHeaderCell("Test Name"));
            table.addCell(getHeaderCell("Result"));
            table.addCell(getHeaderCell("Units"));
            table.addCell(getHeaderCell("Ref. Range"));

            // Data
            if (task.getResults() != null) {
                for (String testCode : task.getTestCodes()) {
                    TestDTO testInfo = null;
                    try {
                        testInfo = catalogClient.getTestByCode(testCode);
                    } catch (Exception e) {
                        System.err.println("Failed to fetch test info for " + testCode + ": " + e.getMessage());
                    }

                    Map<String, String> resultData = task.getResults().get(testCode);

                    String testName = (testInfo != null) ? testInfo.getName() : testCode;
                    String refRange = (testInfo != null && testInfo.getReferenceRange() != null)
                            ? testInfo.getReferenceRange()
                            : "-";
                    String unit = (testInfo != null && testInfo.getUnit() != null) ? testInfo.getUnit() : "-";

                    if (resultData != null) {
                        for (Map.Entry<String, String> entry : resultData.entrySet()) {
                            table.addCell(testName + " (" + entry.getKey() + ")");
                            table.addCell(entry.getValue());
                            table.addCell(unit);
                            table.addCell(refRange);
                        }
                    } else {
                        table.addCell(testName);
                        table.addCell("Pending");
                        table.addCell(unit);
                        table.addCell(refRange);
                    }
                }
            } else {
                document.add(new Paragraph("No results available yet."));
            }

            document.add(table);

            // Footer
            document.add(new Paragraph(" "));
            document.add(new Paragraph(" *** End of Report *** "));

            document.close();
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Error generating PDF: " + e.getMessage(), e);
        }

        return out.toByteArray();
    }

    private PdfPCell getCell(String text, int border) {
        PdfPCell cell = new PdfPCell(new Phrase(text));
        cell.setBorder(border);
        cell.setPadding(5);
        return cell;
    }

    private PdfPCell getHeaderCell(String text) {
        PdfPCell cell = new PdfPCell(new Phrase(text, FontFactory.getFont(FontFactory.HELVETICA_BOLD)));
        cell.setBackgroundColor(java.awt.Color.LIGHT_GRAY);
        cell.setPadding(5);
        return cell;
    }
}
