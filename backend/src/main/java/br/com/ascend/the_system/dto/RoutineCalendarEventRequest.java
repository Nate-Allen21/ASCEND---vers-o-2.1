package br.com.ascend.the_system.dto;

public record RoutineCalendarEventRequest(
        String title,
        String category,
        String date,
        String startTime,
        String endTime,
        String notes,
        int priority
) {
}
